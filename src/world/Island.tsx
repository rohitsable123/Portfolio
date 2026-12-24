import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  getTerrainHeight,
  getRiverCenterZ,
  RIVER_HALF_WIDTH,
  RIVER_WATER_Y,
  fbm,
} from './terrain';
import { getFlagstoneTexture, getSandstoneTexture } from './textures';
import { BrassLamp } from './architecture/IndianArchKit';
import { smoothFactor, timeState } from './timeOfDay';

/**
 * Grounded Ancient Indian River-Valley Landscape:
 * - Lush green terrain fading into layered distant mountain ridges
 * - Winding river channel with serene blue water
 * - Grand Multi-Arch Sandstone Bridge connecting to Rajya Dwar
 * - Iconic recessed Central Baoli (Stepwell) reflecting pool courtyard
 * - Distant cascading hill waterfall feeding the valley
 */
export const Island: React.FC = () => {
  const waterfallRef = useRef<THREE.Mesh>(null);
  const riverMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const poolMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const waterfallMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const waterDay = useMemo(() => new THREE.Color('#3c8ea8'), []);
  const waterNight = useMemo(() => new THREE.Color('#1f4e66'), []);
  const fallDay = useMemo(() => new THREE.Color('#ccecf7'), []);
  const fallNight = useMemo(() => new THREE.Color('#659cb8'), []);

  const sandstoneTex = useMemo(() => getSandstoneTexture('warm', 3, 1), []);
  const redStoneTex = useMemo(() => getSandstoneTexture('red', 2, 1), []);
  const flagTex = useMemo(() => getFlagstoneTexture(6, 6), []);

  const { valleyGeo, riverGeo } = useMemo(() => {
    // 1. Expansive terrain mesh (136x136) with vertex-colored grass, earth, riverbank & rock peaks
    const size = 136;
    const segs = 92;
    const geo = new THREE.PlaneGeometry(size, size, segs, segs);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position as THREE.BufferAttribute;
    const colors: number[] = [];
    const colGrass = new THREE.Color('#4f7337');
    const colDryMeadow = new THREE.Color('#738242');
    const colEarth = new THREE.Color('#9a7d58');
    const colBank = new THREE.Color('#7f684c');
    const colMountain = new THREE.Color('#6a6c5e');
    const colPeak = new THREE.Color('#8e8575');
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y = getTerrainHeight(x, z);
      pos.setY(i, y);

      const n = fbm(x * 0.14, z * 0.14, 3);
      tmp.copy(colGrass).lerp(colDryMeadow, Math.max(0, (n - 0.42) * 1.8));

      // Warm soil around river banks
      const rd = Math.abs(z - getRiverCenterZ(x));
      if (rd < RIVER_HALF_WIDTH + 2.4) {
        tmp.lerp(colBank, Math.min(0.85, (1 - rd / (RIVER_HALF_WIDTH + 2.4)) * 1.25));
      }

      // Soft warm earth tint across inner city grounds
      const cityD = Math.hypot(x * 0.85, z);
      if (cityD < 24 && rd > RIVER_HALF_WIDTH + 1.2) {
        tmp.lerp(colEarth, 0.22);
      }

      // Distant mountains shift toward dusty green-slate & warm sandstone peaks
      if (y > 4.2) {
        tmp.lerp(colMountain, Math.min(0.82, (y - 4.2) / 7));
      }
      if (y > 11.5) {
        tmp.lerp(colPeak, Math.min(0.6, (y - 11.5) / 8));
      }
      tmp.multiplyScalar(0.9 + n * 0.2);
      colors.push(tmp.r, tmp.g, tmp.b);
    }

    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    // 2. Winding river ribbon following getRiverCenterZ(x)
    const rPos: number[] = [];
    const rIdx: number[] = [];
    const rSamples = 56;
    for (let i = 0; i <= rSamples; i++) {
      const x = -66 + (i / rSamples) * 132;
      const cz = getRiverCenterZ(x);
      rPos.push(
        x,
        RIVER_WATER_Y,
        cz - (RIVER_HALF_WIDTH + 1.2),
        x,
        RIVER_WATER_Y,
        cz + (RIVER_HALF_WIDTH + 1.2)
      );
      if (i < rSamples) {
        const b = i * 2;
        rIdx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    }
    const rGeo = new THREE.BufferGeometry();
    rGeo.setAttribute('position', new THREE.Float32BufferAttribute(rPos, 3));
    rGeo.setIndex(rIdx);
    rGeo.computeVertexNormals();

    return { valleyGeo: geo, riverGeo: rGeo };
  }, []);

  useFrame((state) => {
    const f = smoothFactor(timeState.factor);
    if (waterfallRef.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 3.8) * 0.04;
      waterfallRef.current.scale.set(s, 1, 1);
    }
    if (riverMatRef.current) {
      riverMatRef.current.color.copy(waterNight).lerp(waterDay, f);
    }
    if (poolMatRef.current) {
      poolMatRef.current.color.copy(waterNight).lerp(waterDay, f);
    }
    if (waterfallMatRef.current) {
      waterfallMatRef.current.color.copy(fallNight).lerp(fallDay, f);
      waterfallMatRef.current.opacity = 0.35 + f * 0.27;
    }
  });

  const bridgeZ = getRiverCenterZ(0);

  return (
    <group name="ancient-indian-valley">
      {/* Grounded valley terrain + layered distant mountains */}
      <mesh geometry={valleyGeo} receiveShadow>
        <meshStandardMaterial vertexColors roughness={0.94} metalness={0.0} />
      </mesh>

      {/* Winding blue river */}
      <mesh geometry={riverGeo} receiveShadow>
        <meshPhysicalMaterial
          ref={riverMatRef}
          color="#3c8ea8"
          transparent
          opacity={0.86}
          roughness={0.14}
          metalness={0.08}
          clearcoat={0.75}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Distant cascading waterfall on the far north-eastern ridge */}
      <mesh ref={waterfallRef} position={[34, 8.2, -38]} rotation={[0.25, -0.35, 0]}>
        <planeGeometry args={[2.8, 17]} />
        <meshBasicMaterial
          ref={waterfallMatRef}
          color="#ccecf7"
          transparent
          opacity={0.62}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Grand Multi-Arch Sandstone Bridge across river leading to Rajya Dwar */}
      <group position={[0, 0, bridgeZ]} name="sandstone-river-bridge">
        {/* Main roadway deck */}
        <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.4, 0.48, 11.4]} />
          <meshStandardMaterial map={flagTex} roughness={0.88} />
        </mesh>
        {/* Bridge piers dipping cleanly into riverbed */}
        {[-3.6, 0, 3.6].map((pz, idx) => (
          <group key={idx} position={[0, -0.65, pz]}>
            <mesh position={[0, 0, 0]} castShadow receiveShadow>
              <boxGeometry args={[5.8, 1.85, 1.15]} />
              <meshStandardMaterial map={sandstoneTex} roughness={0.88} />
            </mesh>
            {/* Ornamental cutwater nose */}
            <mesh position={[2.95, -0.1, 0]} rotation={[0, Math.PI / 4, 0]}>
              <boxGeometry args={[0.75, 1.65, 0.75]} />
              <meshStandardMaterial color="#a47c56" roughness={0.88} />
            </mesh>
            <mesh position={[-2.95, -0.1, 0]} rotation={[0, Math.PI / 4, 0]}>
              <boxGeometry args={[0.75, 1.65, 0.75]} />
              <meshStandardMaterial color="#a47c56" roughness={0.88} />
            </mesh>
          </group>
        ))}
        {/* Carved side parapets */}
        {[-2.58, 2.58].map((bx, idx) => (
          <group key={idx}>
            <mesh position={[bx, 0.88, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.28, 0.72, 11.4]} />
              <meshStandardMaterial map={redStoneTex} roughness={0.85} />
            </mesh>
            {/* Carved stone finial posts */}
            {[-5.3, -1.8, 1.8, 5.3].map((pz, pi) => (
              <mesh key={pi} position={[bx, 1.38, pz]} castShadow>
                <sphereGeometry args={[0.18, 10, 10]} />
                <meshStandardMaterial color="#c9a579" roughness={0.78} />
              </mesh>
            ))}
          </group>
        ))}
        <BrassLamp position={[-2.55, 1.24, 5.3]} scale={0.72} />
        <BrassLamp position={[2.55, 1.24, 5.3]} scale={0.72} />
        <BrassLamp position={[-2.55, 1.24, -5.3]} scale={0.72} />
        <BrassLamp position={[2.55, 1.24, -5.3]} scale={0.72} />
      </group>

      {/* Central Baoli / Stepwell Courtyard Reservoir — Iconic Heart of the Civilisation */}
      <group position={[0, 0, -2.0]} name="central-baoli-stepwell">
        {/* Outer dressed sandstone courtyard plaza */}
        <mesh position={[0, 0.06, 0]} receiveShadow>
          <boxGeometry args={[14.2, 0.12, 13.4]} />
          <meshStandardMaterial map={flagTex} roughness={0.9} />
        </mesh>

        {/* Low carved perimeter kerb around reflecting stepwell */}
        {[
          { p: [0, 0.34, -4.15] as [number, number, number], s: [8.9, 0.44, 0.48] as [number, number, number] },
          { p: [0, 0.34, 4.15] as [number, number, number], s: [8.9, 0.44, 0.48] as [number, number, number] },
          { p: [-4.25, 0.34, 0] as [number, number, number], s: [0.48, 0.44, 8.1] as [number, number, number] },
          { p: [4.25, 0.34, 0] as [number, number, number], s: [0.48, 0.44, 8.1] as [number, number, number] },
        ].map((wall, idx) => (
          <mesh key={idx} position={wall.p} castShadow receiveShadow>
            <boxGeometry args={wall.s} />
            <meshStandardMaterial map={sandstoneTex} roughness={0.86} />
          </mesh>
        ))}

        {/* Three symmetrical stepped sandstone tiers framing the central reflecting pool */}
        {[
          { y: 0.04, outer: 7.9, h: 0.12 },
          { y: -0.06, outer: 6.8, h: 0.12 },
          { y: -0.15, outer: 5.7, h: 0.12 },
        ].map((tier, idx) => (
          <group key={idx}>
            <mesh position={[0, tier.y, -tier.outer / 2 + 0.25]} receiveShadow>
              <boxGeometry args={[tier.outer, tier.h, 0.56]} />
              <meshStandardMaterial color={idx % 2 === 0 ? '#b99369' : '#a9845c'} roughness={0.88} />
            </mesh>
            <mesh position={[0, tier.y, tier.outer / 2 - 0.25]} receiveShadow>
              <boxGeometry args={[tier.outer, tier.h, 0.56]} />
              <meshStandardMaterial color={idx % 2 === 0 ? '#b99369' : '#a9845c'} roughness={0.88} />
            </mesh>
            <mesh position={[-tier.outer / 2 + 0.25, tier.y, 0]} receiveShadow>
              <boxGeometry args={[0.56, tier.h, tier.outer - 0.9]} />
              <meshStandardMaterial color={idx % 2 === 0 ? '#b99369' : '#a9845c'} roughness={0.88} />
            </mesh>
            <mesh position={[tier.outer / 2 - 0.25, tier.y, 0]} receiveShadow>
              <boxGeometry args={[0.56, tier.h, tier.outer - 0.9]} />
              <meshStandardMaterial color={idx % 2 === 0 ? '#b99369' : '#a9845c'} roughness={0.88} />
            </mesh>
          </group>
        ))}

        {/* Tranquil sky-reflecting stepwell pool */}
        <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[7.9, 7.6]} />
          <meshPhysicalMaterial
            ref={poolMatRef}
            color="#3c8ea8"
            transparent
            opacity={0.88}
            roughness={0.08}
            metalness={0.14}
            clearcoat={0.88}
          />
        </mesh>

        {/* Central small carved marble lotus island plinth inside the pool */}
        <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.05, 1.2, 0.26, 8]} />
          <meshStandardMaterial color="#e5d8c2" roughness={0.75} />
        </mesh>
        <mesh position={[0, 0.42, 0]} castShadow>
          <cylinderGeometry args={[0.42, 0.62, 0.34, 12]} />
          <meshStandardMaterial color="#c9a579" roughness={0.75} />
        </mesh>
        <BrassLamp position={[0, 0.56, 0]} scale={0.78} />

        {/* Corner ceremonial oil lamps around the stepwell */}
        <BrassLamp position={[-4.25, 0.56, -4.15]} scale={0.78} />
        <BrassLamp position={[4.25, 0.56, -4.15]} scale={0.78} />
        <BrassLamp position={[-4.25, 0.56, 4.15]} scale={0.78} />
        <BrassLamp position={[4.25, 0.56, 4.15]} scale={0.78} />
      </group>
    </group>
  );
};
