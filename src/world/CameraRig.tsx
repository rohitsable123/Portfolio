import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { LOCATION_MAP, LOCATIONS, OVERVIEW_CAMERA } from '../data/locations';
import { useWorldStore } from '../store/worldStore';
import { useReducedMotion } from '../hooks/useMediaHooks';

export const CameraRig: React.FC = () => {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const keysRef = useRef<Record<string, boolean>>({});

  const cameraState = useWorldStore((s) => s.cameraState);
  const activeLocation = useWorldStore((s) => s.activeLocation);
  const resetCounter = useWorldStore((s) => s.resetCounter);
  const keyboardEnabled = useWorldStore((s) => s.keyboardEnabled);
  const recruiterMode = useWorldStore((s) => s.recruiterMode);
  const terminalOpen = useWorldStore((s) => s.terminalOpen);
  const setCameraState = useWorldStore((s) => s.setCameraState);

  const reducedMotion = useReducedMotion();

  const desiredPos = useRef(
    new THREE.Vector3(
      OVERVIEW_CAMERA.position.x,
      OVERVIEW_CAMERA.position.y,
      OVERVIEW_CAMERA.position.z
    )
  );
  const desiredTarget = useRef(
    new THREE.Vector3(
      OVERVIEW_CAMERA.target.x,
      OVERVIEW_CAMERA.target.y,
      OVERVIEW_CAMERA.target.z
    )
  );

  // Sync desired camera destination when active location or reset changes
  useEffect(() => {
    if (activeLocation) {
      const loc = LOCATION_MAP[activeLocation];
      desiredPos.current.set(
        loc.cameraPosition.x,
        loc.cameraPosition.y,
        loc.cameraPosition.z
      );
      desiredTarget.current.set(
        loc.cameraTarget.x,
        loc.cameraTarget.y,
        loc.cameraTarget.z
      );
    } else {
      desiredPos.current.set(
        OVERVIEW_CAMERA.position.x,
        OVERVIEW_CAMERA.position.y,
        OVERVIEW_CAMERA.position.z
      );
      desiredTarget.current.set(
        OVERVIEW_CAMERA.target.x,
        OVERVIEW_CAMERA.target.y,
        OVERVIEW_CAMERA.target.z
      );
    }
  }, [activeLocation, resetCounter]);

  // Keyboard listeners for W/A/S/D, E, ESC, and quick terminal toggle (`)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      const isTyping = tag === 'input' || tag === 'textarea';

      if (e.key === 'Escape') {
        const st = useWorldStore.getState();
        if (st.lightboxItem) {
          st.closeLightbox();
        } else if (st.secretOpen) {
          st.setSecretOpen(false);
        } else if (st.terminalOpen) {
          st.setTerminalOpen(false);
        } else if (st.settingsOpen) {
          st.setSettingsOpen(false);
        } else if (st.helpOpen) {
          st.setHelpOpen(false);
        } else if (st.selectedProjectId) {
          st.setSelectedProjectId(null);
        } else if (st.recruiterMode) {
          st.setRecruiterMode(false);
        } else if (st.activeLocation || st.tourActive) {
          st.returnToOverview();
        }
        return;
      }

      if (isTyping) return;

      if (e.key === '`') {
        e.preventDefault();
        const st = useWorldStore.getState();
        st.setTerminalOpen(!st.terminalOpen);
        return;
      }

      if (!keyboardEnabled || recruiterMode || terminalOpen) return;

      const lower = e.key.toLowerCase();
      keysRef.current[lower] = true;

      if (lower === 'e') {
        const st = useWorldStore.getState();
        const targetId =
          st.hoveredLocation ?? LOCATIONS[st.selectedLocationIndex].id;
        st.focusLocation(targetId);
      } else if (lower === 'arrowright') {
        useWorldStore.getState().cycleHighlightLocation(1);
      } else if (lower === 'arrowleft') {
        useWorldStore.getState().cycleHighlightLocation(-1);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [keyboardEnabled, recruiterMode, terminalOpen]);

  // Cancel active transition when user manually drags/zooms
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const handleStart = () => {
      const st = useWorldStore.getState();
      if (st.cameraState === 'TRANSITIONING' || st.cameraState === 'RETURNING') {
        st.setCameraState(st.activeLocation ? 'LOCATION_FOCUS' : 'OVERVIEW');
      }
    };
    controls.addEventListener('start', handleStart);
    return () => controls.removeEventListener('start', handleStart);
  }, []);

  const forwardVec = useRef(new THREE.Vector3());
  const rightVec = useRef(new THREE.Vector3());
  const upVec = new THREE.Vector3(0, 1, 0);

  useFrame((_, rawDelta) => {
    const controls = controlsRef.current;
    if (!controls) return;
    const delta = Math.min(rawDelta, 0.05);

    if (cameraState === 'TRANSITIONING' || cameraState === 'RETURNING') {
      const speed = reducedMotion ? 1 : Math.min(1, delta * 3.1);
      camera.position.lerp(desiredPos.current, speed);
      controls.target.lerp(desiredTarget.current, speed);

      const posDist = camera.position.distanceTo(desiredPos.current);
      const tgtDist = controls.target.distanceTo(desiredTarget.current);
      if (posDist < 0.09 && tgtDist < 0.09) {
        camera.position.copy(desiredPos.current);
        controls.target.copy(desiredTarget.current);
        setCameraState(cameraState === 'TRANSITIONING' ? 'LOCATION_FOCUS' : 'OVERVIEW');
      }
    } else if (keyboardEnabled && !recruiterMode && !terminalOpen) {
      // Optional smooth W / A / S / D world exploration drift
      const moveSpeed = 10 * delta;
      let moveF = 0;
      let moveR = 0;
      if (keysRef.current['w']) moveF += 1;
      if (keysRef.current['s']) moveF -= 1;
      if (keysRef.current['d']) moveR += 1;
      if (keysRef.current['a']) moveR -= 1;

      if (moveF !== 0 || moveR !== 0) {
        camera.getWorldDirection(forwardVec.current);
        forwardVec.current.y = 0;
        forwardVec.current.normalize();
        rightVec.current.crossVectors(forwardVec.current, upVec).normalize();

        const dx =
          (forwardVec.current.x * moveF + rightVec.current.x * moveR) * moveSpeed;
        const dz =
          (forwardVec.current.z * moveF + rightVec.current.z * moveR) * moveSpeed;

        // Clamp exploration smoothly within the ancient valley bounds
        const nextX = THREE.MathUtils.clamp(controls.target.x + dx, -26, 26);
        const nextZ = THREE.MathUtils.clamp(controls.target.z + dz, -26, 26);
        const actualDx = nextX - controls.target.x;
        const actualDz = nextZ - controls.target.z;

        controls.target.x += actualDx;
        controls.target.z += actualDz;
        camera.position.x += actualDx;
        camera.position.z += actualDz;
      }
    }

    controls.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.06}
      enablePan={false}
      minDistance={7.5}
      maxDistance={72}
      minPolarAngle={0.22}
      maxPolarAngle={Math.PI * 0.46}
      rotateSpeed={0.62}
      zoomSpeed={0.78}
    />
  );
};
