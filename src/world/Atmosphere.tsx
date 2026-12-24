import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useWorldStore } from '../store/worldStore';
import { useReducedMotion } from '../hooks/useMediaHooks';
import { mulberry32 } from './terrain';
import { duskBell, smoothFactor, stepTimeOfDay } from './timeOfDay';

/**
 * Golden-Hour Sky Dome with a slow, cinematic Day <-> Dusk/Sunset <-> Lantern Night sweep.
 * Sun sets gracefully along an arc while stars and the moon softly fade in.
 */
export const Atmosphere: React.FC = () => {
  const theme = useWorldStore((s) => s.theme);
  const highQuality = useWorldStore((s) => s.highQuality);
  const reducedMotion = useReducedMotion();
  const isDay = theme === 'day';

  const cloudsRef = useRef<THREE.Group>(null);
  const fogRef = useRef<THREE.Fog>(null);
  const sunGroupRef = useRef<THREE.Group>(null);
  const sunCoreMat = useRef<THREE.MeshBasicMaterial>(null);
  const sunHaloMat = useRef<THREE.MeshBasicMaterial>(null);
  const moonGroupRef = useRef<THREE.Group>(null);
  const moonCoreMat = useRef<THREE.MeshBasicMaterial>(null);
  const moonHaloMat = useRef<THREE.MeshBasicMaterial>(null);
  const starsMatRef = useRef<THREE.PointsMaterial>(null);
  const cloudMatsRef = useRef<THREE.MeshStandardMaterial[]>([]);

  const skyUniforms = useMemo(
    () => ({
      uTop: { value: new THREE.Color('#4a83bd') },
      uMid: { value: new THREE.Color('#a9c8df') },
      uHorizon: { value: new THREE.Color('#f3d9ae') },
    }),
    []
  );

  // Reusable color constants (zero per-frame allocations)
  const palette = useMemo(
    () => ({
      dayTop: new THREE.Color('#4a83bd'),
      duskTop: new THREE.Color('#2d3a68'),
      nightTop: new THREE.Color('#0d1426'),
      dayMid: new THREE.Color('#a9c8df'),
      duskMid: new THREE.Color('#b86e56'),
      nightMid: new THREE.Color('#1c253d'),
      dayHor: new THREE.Color('#f3d9ae'),
      duskHor: new THREE.Color('#ee8d53'),
      nightHor: new THREE.Color('#2b2430'),
      dayFog: new THREE.Color('#ebd9bd'),
      duskFog: new THREE.Color('#c88b6b'),
      nightFog: new THREE.Color('#1e1a24'),
      daySun: new THREE.Color('#fff3cf'),
      duskSun: new THREE.Color('#ff8e47'),
      dayCloud: new THREE.Color('#fff8eb'),
      duskCloud: new THREE.Color('#f0b692'),
      nightCloud: new THREE.Color('#4e4a59'),
      dayCloudEm: new THREE.Color('#fae7c8'),
      duskCloudEm: new THREE.Color('#c46840'),
      nightCloudEm: new THREE.Color('#231e24'),
      tmpA: new THREE.Color(),
      tmpB: new THREE.Color(),
    }),
    []
  );

  const cloudClusters = useMemo(() => {
    const rand = mulberry32(3030);
    return Array.from({ length: 16 }, (_, i) => {
      const a = (i / 16) * Math.PI * 2 + (rand() - 0.5) * 0.4;
      const dist = 48 + rand() * 32;
      const y = 18 + rand() * 14;
      return {
        x: Math.cos(a) * dist,
        y,
        z: Math.sin(a) * dist,
        scale: 1.4 + rand() * 1.1,
        puffs: Array.from({ length: 4 }, (_, p) => ({
          ox: (p - 1.5) * 2.2,
          oy: (rand() - 0.5) * 0.9,
          oz: (rand() - 0.5) * 1.8,
          r: 1.7 + rand() * 1.3,
        })),
      };
    });
  }, []);

  const starGeo = useMemo(() => {
    const rand = mulberry32(9911);
    const count = highQuality ? 850 : 360;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(0.18 + rand() * 0.82); // upper hemisphere only
      const r = 105 + rand() * 25;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [highQuality]);

  useFrame((state, delta) => {
    const raw = stepTimeOfDay(isDay, delta, reducedMotion);
    const f = smoothFactor(raw);
    const dusk = duskBell(raw);

    // 3-way sky blend passing through warm sunset/sunrise glow
    palette.tmpA.copy(palette.nightTop).lerp(palette.dayTop, f);
    skyUniforms.uTop.value.copy(palette.tmpA).lerp(palette.duskTop, dusk * 0.65);

    palette.tmpA.copy(palette.nightMid).lerp(palette.dayMid, f);
    skyUniforms.uMid.value.copy(palette.tmpA).lerp(palette.duskMid, dusk * 0.72);

    palette.tmpA.copy(palette.nightHor).lerp(palette.dayHor, f);
    skyUniforms.uHorizon.value.copy(palette.tmpA).lerp(palette.duskHor, dusk * 0.82);

    // Fog color transition
    if (fogRef.current) {
      palette.tmpA.copy(palette.nightFog).lerp(palette.dayFog, f);
      fogRef.current.color.copy(palette.tmpA).lerp(palette.duskFog, dusk * 0.6);
    }

    // Sun gracefully descends below the mountain horizon as f -> 0
    if (sunGroupRef.current) {
      const sunY = -12 + f * 38;
      const sunX = -46 - (1 - f) * 14;
      sunGroupRef.current.position.set(sunX, sunY, -64);
      sunGroupRef.current.visible = f > 0.04;
    }
    if (sunCoreMat.current && sunHaloMat.current) {
      sunCoreMat.current.color.copy(palette.daySun).lerp(palette.duskSun, dusk);
      sunCoreMat.current.opacity = Math.min(1, Math.max(0, (f - 0.05) * 1.4));
      sunHaloMat.current.color.copy(palette.duskSun).lerp(palette.dayHor, f);
      sunHaloMat.current.opacity = (0.24 + dusk * 0.14) * Math.min(1, f * 1.5);
    }

    // Moon softly rises as dusk deepens
    const nightVis = Math.max(0, 1 - f * 1.65);
    if (moonGroupRef.current) {
      moonGroupRef.current.position.set(42, -8 + (1 - f) * 40, -62);
      moonGroupRef.current.visible = nightVis > 0.01;
    }
    if (moonCoreMat.current && moonHaloMat.current) {
      moonCoreMat.current.opacity = nightVis;
      moonHaloMat.current.opacity = nightVis * 0.16;
    }

    // Stars smoothly fade in/out across twilight
    if (starsMatRef.current) {
      const starOp = Math.max(0, (0.55 - f) / 0.55);
      starsMatRef.current.opacity = starOp * starOp * 0.9;
    }

    // Clouds smoothly warm into sunset peach, then cool indigo at night
    palette.tmpA.copy(palette.nightCloud).lerp(palette.dayCloud, f);
    palette.tmpA.lerp(palette.duskCloud, dusk * 0.72);
    palette.tmpB.copy(palette.nightCloudEm).lerp(palette.dayCloudEm, f);
    palette.tmpB.lerp(palette.duskCloudEm, dusk * 0.65);
    const cloudOp = 0.34 + f * 0.38;

    cloudMatsRef.current.forEach((m) => {
      if (!m) return;
      m.color.copy(palette.tmpA);
      m.emissive.copy(palette.tmpB);
      m.opacity = cloudOp;
    });

    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = state.clock.elapsedTime * 0.006;
    }
  });

  return (
    <group>
      <mesh scale={165}>
        <sphereGeometry args={[1, 32, 24]} />
        <shaderMaterial
          side={THREE.BackSide}
          depthWrite={false}
          uniforms={skyUniforms}
          vertexShader={`
            varying vec3 vDir;
            void main() {
              vec4 wp = modelMatrix * vec4(position, 1.0);
              vDir = normalize(wp.xyz);
              gl_Position = projectionMatrix * viewMatrix * wp;
            }
          `}
          fragmentShader={`
            uniform vec3 uTop;
            uniform vec3 uMid;
            uniform vec3 uHorizon;
            varying vec3 vDir;
            void main() {
              float h = max(0.0, vDir.y);
              vec3 col = h > 0.24
                ? mix(uMid, uTop, smoothstep(0.24, 0.85, h))
                : mix(uHorizon, uMid, smoothstep(0.0, 0.24, h));
              gl_FragColor = vec4(col, 1.0);
            }
          `}
        />
      </mesh>

      {/* Smoothly shifting atmospheric valley mist */}
      <fog ref={fogRef} attach="fog" args={['#ebd9bd', 52, 138]} />

      {/* Descending golden Sun */}
      <group ref={sunGroupRef} position={[-46, 26, -64]}>
        <mesh>
          <sphereGeometry args={[5.2, 24, 24]} />
          <meshBasicMaterial ref={sunCoreMat} color="#fff3cf" transparent opacity={1} />
        </mesh>
        <mesh>
          <sphereGeometry args={[9.8, 24, 24]} />
          <meshBasicMaterial
            ref={sunHaloMat}
            color="#f6d497"
            transparent
            opacity={0.26}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Rising silver Moon */}
      <group ref={moonGroupRef} position={[42, -8, -62]} visible={false}>
        <mesh>
          <sphereGeometry args={[2.8, 24, 24]} />
          <meshBasicMaterial ref={moonCoreMat} color="#ede6d6" transparent opacity={0} />
        </mesh>
        <mesh>
          <sphereGeometry args={[5.6, 24, 24]} />
          <meshBasicMaterial
            ref={moonHaloMat}
            color="#a8b4c8"
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Smoothly fading twilight starfield */}
      <points geometry={starGeo}>
        <pointsMaterial
          ref={starsMatRef}
          color="#f8f2e6"
          size={0.55}
          transparent
          opacity={0}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Soft distant high clouds */}
      <group ref={cloudsRef}>
        {cloudClusters.map((c, idx) => (
          <group key={idx} position={[c.x, c.y, c.z]} scale={c.scale}>
            {c.puffs.map((p, pi) => (
              <mesh key={pi} position={[p.ox, p.oy, p.oz]}>
                <dodecahedronGeometry args={[p.r, 1]} />
                <meshStandardMaterial
                  ref={(el) => {
                    if (el) cloudMatsRef.current[idx * 4 + pi] = el;
                  }}
                  color="#fff8eb"
                  emissive="#fae7c8"
                  emissiveIntensity={0.2}
                  roughness={1}
                  transparent
                  opacity={0.72}
                  depthWrite={false}
                />
              </mesh>
            ))}
          </group>
        ))}
      </group>
    </group>
  );
};
