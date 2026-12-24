import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useWorldStore } from '../store/worldStore';
import { duskBell, smoothFactor, timeState } from './timeOfDay';

/**
 * Smoothly animated Golden-Hour Sunlight <-> Sunset Glow <-> Warm Lantern-Lit Night.
 * Reads `timeState.factor` so lighting transitions in lockstep with the sky dome and sun arc.
 */
export const Lighting: React.FC = () => {
  const highQuality = useWorldStore((s) => s.highQuality);

  const ambientRef = useRef<THREE.AmbientLight>(null);
  const hemiRef = useRef<THREE.HemisphereLight>(null);
  const keyRef = useRef<THREE.DirectionalLight>(null);
  const fillRef = useRef<THREE.DirectionalLight>(null);
  const lanternRefs = useRef<(THREE.PointLight | null)[]>([]);

  const colors = useMemo(
    () => ({
      dayAmb: new THREE.Color('#fff2dc'),
      nightAmb: new THREE.Color('#9e95a3'),
      dayHemiSky: new THREE.Color('#d8e7f4'),
      nightHemiSky: new THREE.Color('#424e73'),
      dayHemiGnd: new THREE.Color('#8a6d48'),
      nightHemiGnd: new THREE.Color('#281e17'),
      dayKey: new THREE.Color('#ffebc8'),
      duskKey: new THREE.Color('#ff9d57'),
      nightKey: new THREE.Color('#a8bce0'),
      dayFill: new THREE.Color('#c9dff4'),
      nightFill: new THREE.Color('#5c6c91'),
      tmp: new THREE.Color(),
    }),
    []
  );

  const lanternDefs = useMemo(
    () => [
      { pos: [0, 3.2, 10.6] as [number, number, number], dayI: 10, nightI: 46, dist: 22, col: '#f5b864' },
      { pos: [-16.5, 3.5, -2.0] as [number, number, number], dayI: 12, nightI: 50, dist: 21, col: '#ffca7a' },
      { pos: [16.5, 3.2, -2.0] as [number, number, number], dayI: 9, nightI: 42, dist: 20, col: '#f5be6d' },
      { pos: [6.5, 6.2, -19.5] as [number, number, number], dayI: 12, nightI: 56, dist: 26, col: '#ffd28a' },
      { pos: [12.6, 3.0, 13.0] as [number, number, number], dayI: 7, nightI: 34, dist: 18, col: '#f5b864' },
    ],
    []
  );

  useFrame(() => {
    const raw = timeState.factor;
    const f = smoothFactor(raw);
    const dusk = duskBell(raw);

    if (ambientRef.current) {
      ambientRef.current.intensity = 0.28 + f * 0.26;
      ambientRef.current.color.copy(colors.nightAmb).lerp(colors.dayAmb, f);
    }

    if (hemiRef.current) {
      hemiRef.current.intensity = 0.44 + f * 0.41;
      hemiRef.current.color.copy(colors.nightHemiSky).lerp(colors.dayHemiSky, f);
      hemiRef.current.groundColor.copy(colors.nightHemiGnd).lerp(colors.dayHemiGnd, f);
    }

    if (keyRef.current) {
      // Gentle sun lowering toward horizon during dusk transition
      keyRef.current.position.set(
        -26 + (1 - f) * 6,
        12 + f * 15 - dusk * 4,
        22 - (1 - f) * 6
      );
      keyRef.current.intensity = 0.72 + f * 1.43;
      colors.tmp.copy(colors.nightKey).lerp(colors.dayKey, f);
      keyRef.current.color.copy(colors.tmp).lerp(colors.duskKey, dusk * 0.78);
    }

    if (fillRef.current) {
      fillRef.current.intensity = 0.34 + f * 0.21;
      fillRef.current.color.copy(colors.nightFill).lerp(colors.dayFill, f);
    }

    // Courtyard brass oil lanterns glow gently warmer as darkness settles
    lanternDefs.forEach((def, idx) => {
      const light = lanternRefs.current[idx];
      if (!light) return;
      light.intensity = def.nightI + (def.dayI - def.nightI) * f;
    });
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.54} color="#fff2dc" />
      <hemisphereLight
        ref={hemiRef}
        args={['#d8e7f4', '#8a6d48', 0.85]}
      />
      <directionalLight
        ref={keyRef}
        position={[-26, 26, 22]}
        intensity={2.15}
        color="#ffebc8"
        castShadow={highQuality}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-38}
        shadow-camera-right={38}
        shadow-camera-top={36}
        shadow-camera-bottom={-36}
        shadow-camera-near={2}
        shadow-camera-far={96}
        shadow-bias={-0.0005}
      />
      <directionalLight
        ref={fillRef}
        position={[24, 14, -24]}
        intensity={0.55}
        color="#c9dff4"
      />
      {lanternDefs.map((def, idx) => (
        <pointLight
          key={idx}
          ref={(el) => {
            lanternRefs.current[idx] = el;
          }}
          position={def.pos}
          intensity={def.dayI}
          distance={def.dist}
          decay={2}
          color={def.col}
        />
      ))}
    </>
  );
};
