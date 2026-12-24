import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getMarbleTexture, getSandstoneTexture, getWoodTexture } from '../textures';
import { smoothFactor, timeState } from '../timeOfDay';

/**
 * Traditional carved Indian pillar:
 * stepped kumbha base -> octagonal shaft -> ornamental band -> flared lotus capital -> bracket corbel.
 */
export const CarvedPillar: React.FC<{
  position: [number, number, number];
  height?: number;
  radius?: number;
  material?: 'sandstone' | 'red' | 'marble' | 'wood';
}> = ({ position, height = 3.2, radius = 0.22, material = 'sandstone' }) => {
  const map = useMemo(() => {
    if (material === 'marble') return getMarbleTexture(1, 2);
    if (material === 'red') return getSandstoneTexture('red', 1, 2);
    if (material === 'wood') return getWoodTexture(1, 2);
    return getSandstoneTexture('warm', 1, 2);
  }, [material]);

  const trimColor =
    material === 'marble' ? '#dcd1bd' : material === 'red' ? '#8c4b31' : material === 'wood' ? '#4a2e1b' : '#b28c62';

  const shaftH = height - 0.86;

  return (
    <group position={position}>
      {/* Stepped square plinth base */}
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
        <boxGeometry args={[radius * 2.9, 0.24, radius * 2.9]} />
        <meshStandardMaterial color={trimColor} roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.31, 0]} castShadow receiveShadow>
        <boxGeometry args={[radius * 2.35, 0.16, radius * 2.35]} />
        <meshStandardMaterial map={map} roughness={0.84} />
      </mesh>
      {/* Octagonal carved shaft */}
      <mesh position={[0, 0.39 + shaftH / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[radius * 0.92, radius * 1.04, shaftH, 8]} />
        <meshStandardMaterial map={map} roughness={0.82} />
      </mesh>
      {/* Mid-shaft ornamental ring band */}
      <mesh position={[0, 0.39 + shaftH * 0.56, 0]} castShadow>
        <cylinderGeometry args={[radius * 1.14, radius * 1.14, 0.14, 8]} />
        <meshStandardMaterial color={trimColor} roughness={0.78} />
      </mesh>
      {/* Flared lotus neck capital */}
      <mesh position={[0, height - 0.36, 0]} castShadow>
        <cylinderGeometry args={[radius * 1.38, radius * 0.95, 0.26, 8]} />
        <meshStandardMaterial color={trimColor} roughness={0.8} />
      </mesh>
      {/* Square bracket abacus supporting lintel */}
      <mesh position={[0, height - 0.13, 0]} castShadow receiveShadow>
        <boxGeometry args={[radius * 3.1, 0.22, radius * 3.1]} />
        <meshStandardMaterial map={map} roughness={0.82} />
      </mesh>
    </group>
  );
};

/**
 * Traditional Indian Chhatri pavilion kiosk:
 * octagonal base -> slender pillars -> sloping chhajja eave -> ribbed dome -> lotus finial (kalasha).
 */
export const ChhatriDome: React.FC<{
  position: [number, number, number];
  scale?: number;
  domeMaterial?: 'sandstone' | 'marble' | 'red';
  pillarCount?: 4 | 8;
}> = ({ position, scale = 1, domeMaterial = 'marble', pillarCount = 4 }) => {
  const stoneTex = useMemo(() => getSandstoneTexture('warm', 1, 1), []);
  const domeTex = useMemo(() => {
    if (domeMaterial === 'marble') return getMarbleTexture(2, 2);
    if (domeMaterial === 'red') return getSandstoneTexture('red', 2, 2);
    return getSandstoneTexture('warm', 2, 2);
  }, [domeMaterial]);

  const pillars = useMemo(() => {
    return Array.from({ length: pillarCount }, (_, i) => {
      const a = (i / pillarCount) * Math.PI * 2 + Math.PI / pillarCount;
      return [Math.cos(a) * 0.85, Math.sin(a) * 0.85] as [number, number];
    });
  }, [pillarCount]);

  return (
    <group position={position} scale={scale}>
      {/* Octagonal pavilion floor */}
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.15, 1.24, 0.24, 8]} />
        <meshStandardMaterial map={stoneTex} roughness={0.86} />
      </mesh>
      {/* Slender supporting pillars */}
      {pillars.map(([px, pz], i) => (
        <mesh key={i} position={[px, 0.92, pz]} castShadow>
          <cylinderGeometry args={[0.09, 0.105, 1.38, 8]} />
          <meshStandardMaterial map={stoneTex} roughness={0.82} />
        </mesh>
      ))}
      {/* Sloping chhajja overhanging eaves */}
      <mesh position={[0, 1.62, 0]} castShadow>
        <cylinderGeometry args={[1.08, 1.46, 0.22, 8]} />
        <meshStandardMaterial color="#a87952" roughness={0.84} />
      </mesh>
      {/* Drum collar */}
      <mesh position={[0, 1.88, 0]} castShadow>
        <cylinderGeometry args={[0.88, 0.94, 0.34, 16]} />
        <meshStandardMaterial map={stoneTex} roughness={0.82} />
      </mesh>
      {/* Graceful rounded lotus dome */}
      <mesh position={[0, 2.02, 0]} scale={[1, 0.88, 1]} castShadow>
        <sphereGeometry args={[0.92, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
        <meshStandardMaterial map={domeTex} roughness={0.72} metalness={0.05} />
      </mesh>
      {/* Inverted lotus petal cap */}
      <mesh position={[0, 2.86, 0]} castShadow>
        <coneGeometry args={[0.28, 0.22, 12]} />
        <meshStandardMaterial color="#c49a5c" roughness={0.55} metalness={0.35} />
      </mesh>
      {/* Muted antique gold kalasha finial */}
      <mesh position={[0, 3.08, 0]}>
        <sphereGeometry args={[0.1, 10, 10]} />
        <meshStandardMaterial color="#c99a45" roughness={0.35} metalness={0.72} />
      </mesh>
      <mesh position={[0, 3.26, 0]}>
        <coneGeometry args={[0.045, 0.28, 8]} />
        <meshStandardMaterial color="#c99a45" roughness={0.35} metalness={0.75} />
      </mesh>
    </group>
  );
};

/** Projecting carved jharokha balcony window */
export const JharokhaBalcony: React.FC<{
  position: [number, number, number];
  rotationY?: number;
}> = ({ position, rotationY = 0 }) => {
  const stoneTex = useMemo(() => getSandstoneTexture('warm', 1, 1), []);
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Carved corbel brackets underneath */}
      {[-0.45, 0, 0.45].map((x, i) => (
        <mesh key={i} position={[x, -0.18, 0.22]} castShadow>
          <boxGeometry args={[0.14, 0.26, 0.42]} />
          <meshStandardMaterial color="#9e7852" roughness={0.86} />
        </mesh>
      ))}
      {/* Balcony floor slab */}
      <mesh position={[0, 0, 0.34]} castShadow receiveShadow>
        <boxGeometry args={[1.38, 0.14, 0.68]} />
        <meshStandardMaterial map={stoneTex} roughness={0.84} />
      </mesh>
      {/* Carved railing */}
      <mesh position={[0, 0.28, 0.62]} castShadow>
        <boxGeometry args={[1.3, 0.44, 0.1]} />
        <meshStandardMaterial color="#b08960" roughness={0.84} />
      </mesh>
      {/* Flanking miniature columns */}
      {[-0.5, 0.5].map((x, i) => (
        <mesh key={i} position={[x, 0.85, 0.52]} castShadow>
          <cylinderGeometry args={[0.06, 0.07, 1.05, 8]} />
          <meshStandardMaterial map={stoneTex} roughness={0.84} />
        </mesh>
      ))}
      {/* Dark shadowed inner alcove */}
      <mesh position={[0, 0.82, 0.06]}>
        <boxGeometry args={[0.92, 1.05, 0.08]} />
        <meshStandardMaterial color="#3c2618" roughness={0.95} />
      </mesh>
      {/* Curved bangla canopy eave */}
      <mesh position={[0, 1.44, 0.42]} rotation={[0.25, 0, 0]} castShadow>
        <boxGeometry args={[1.56, 0.14, 0.78]} />
        <meshStandardMaterial color="#9a5c3c" roughness={0.84} />
      </mesh>
    </group>
  );
};

/** Traditional multi-step carved sandstone staircase with side cheek walls */
export const SandstoneStairs: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  width?: number;
  height?: number;
  depth?: number;
  steps?: number;
}> = ({ position, rotationY = 0, width = 3.2, height = 0.8, depth = 1.6, steps = 5 }) => {
  const stoneTex = useMemo(() => getSandstoneTexture('warm', 2, 1), []);
  const stepH = height / steps;
  const stepD = depth / steps;

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {Array.from({ length: steps }, (_, i) => {
        const curH = stepH * (i + 1);
        const curZ = depth - stepD * (i + 0.5);
        return (
          <mesh
            key={i}
            position={[0, curH / 2, curZ]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[width, curH, stepD + 0.04]} />
            <meshStandardMaterial map={stoneTex} roughness={0.88} />
          </mesh>
        );
      })}
      {/* Left & Right low stone balustrade cheek walls */}
      {[-width / 2 - 0.12, width / 2 + 0.12].map((x, idx) => (
        <mesh key={idx} position={[x, height * 0.56, depth * 0.5]} castShadow receiveShadow>
          <boxGeometry args={[0.24, height * 1.12, depth + 0.1]} />
          <meshStandardMaterial color="#a47c56" roughness={0.88} />
        </mesh>
      ))}
    </group>
  );
};

/** Traditional stone/brass diya oil lamp post with warm gentle flame */
export const BrassLamp: React.FC<{
  position: [number, number, number];
  scale?: number;
}> = ({ position, scale = 1 }) => {
  const flameRef = useRef<THREE.Mesh>(null);
  const flameMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const dayFlame = useMemo(() => new THREE.Color('#f59e0b'), []);
  const nightFlame = useMemo(() => new THREE.Color('#ffd074'), []);

  useFrame((state) => {
    const f = smoothFactor(timeState.factor);
    if (flameRef.current) {
      const glowBloom = 1 + (1 - f) * 0.28;
      const flicker = 1 + Math.sin(state.clock.elapsedTime * 7 + position[0] * 3) * 0.12;
      flameRef.current.scale.set(flicker * glowBloom, flicker * 1.15 * glowBloom, flicker * glowBloom);
    }
    if (flameMatRef.current) {
      flameMatRef.current.color.copy(nightFlame).lerp(dayFlame, f);
    }
  });

  return (
    <group position={position} scale={scale}>
      {/* Stone pedestal */}
      <mesh position={[0, 0.38, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.22, 0.76, 8]} />
        <meshStandardMaterial color="#8c6a4a" roughness={0.88} />
      </mesh>
      {/* Brass bowl */}
      <mesh position={[0, 0.82, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.09, 0.16, 12]} />
        <meshStandardMaterial color="#b8893c" roughness={0.35} metalness={0.78} />
      </mesh>
      {/* Warm flickering oil flame */}
      <mesh ref={flameRef} position={[0, 0.98, 0]}>
        <coneGeometry args={[0.07, 0.2, 8]} />
        <meshBasicMaterial ref={flameMatRef} color="#f59e0b" />
      </mesh>
    </group>
  );
};
