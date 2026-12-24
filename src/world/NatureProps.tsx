import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useWorldStore } from '../store/worldStore';
import { useIsMobile } from '../hooks/useMediaHooks';
import {
  getRiverCenterZ,
  getTerrainHeight,
  isInsideMonumentPad,
  mulberry32,
  RIVER_HALF_WIDTH,
} from './terrain';
import { smoothFactor, timeState } from './timeOfDay';

interface TreeSpot {
  x: number;
  y: number;
  z: number;
  scale: number;
  rotY: number;
  kind: 'banyan' | 'cypress';
  shade: number;
}

/**
 * Natural Indian valley vegetation & wildlife:
 * spreading banyan/neem shade trees, tall slender garden cypresses/ashokas,
 * lush shrubs, weathered riverbank boulders, and serene soaring birds overhead.
 */
export const NatureProps: React.FC = () => {
  const isMobile = useIsMobile();
  const highQuality = useWorldStore((s) => s.highQuality);
  const density = isMobile || !highQuality ? 0.6 : 1.0;

  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const banyanMainRef = useRef<THREE.InstancedMesh>(null);
  const banyanSubRef = useRef<THREE.InstancedMesh>(null);
  const cypressRef = useRef<THREE.InstancedMesh>(null);
  const bushRef = useRef<THREE.InstancedMesh>(null);
  const rockRef = useRef<THREE.InstancedMesh>(null);
  const birdsRef = useRef<THREE.Group>(null);
  const birdMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#3c342e', transparent: true, opacity: 1 }),
    []
  );
  const foliageDay = useMemo(() => new THREE.Color('#ffffff'), []);
  const foliageNight = useMemo(() => new THREE.Color('#6b7285'), []);

  const { banyans, cypresses, bushes, rocks } = useMemo(() => {
    const rand = mulberry32(1498);
    const bList: TreeSpot[] = [];
    const cList: TreeSpot[] = [];
    const shList: { x: number; y: number; z: number; s: number; shade: number }[] = [];
    const rList: { x: number; y: number; z: number; sx: number; sy: number; sz: number; rotY: number }[] = [];

    // Curated royal garden trees framing Rajya Dwar, Gurukul & Vijay Mandap vistas
    const curated: [number, number, 'banyan' | 'cypress', number][] = [
      // Flanking Rajya Dwar courtyard garden
      [-8.5, 11.2, 'banyan', 1.25],
      [7.4, 15.2, 'cypress', 1.05],
      [-5.6, 15.4, 'cypress', 1.12],
      // Peaceful Gurukul banyan shade grove
      [-19.8, -14.8, 'banyan', 1.38],
      [-18.8, -21.2, 'banyan', 1.28],
      [-10.2, -23.8, 'banyan', 1.32],
      [-5.5, -18.2, 'cypress', 1.1],
      // Flanking Vijay Mandap acropolis terrace
      [-1.8, -22.8, 'cypress', 1.22],
      [15.4, -22.2, 'cypress', 1.26],
      [16.8, -17.5, 'banyan', 1.24],
      // Flanking Shilpa Mandap & Vidya Kendra
      [-24.2, -6.2, 'banyan', 1.2],
      [-24.4, 2.8, 'banyan', 1.16],
      [24.2, -5.8, 'banyan', 1.2],
      [24.0, 2.4, 'cypress', 1.15],
      // Riverfront trees by Sampark Dwar
      [19.2, 13.5, 'banyan', 1.18],
      [17.8, 17.0, 'cypress', 1.08],
      // South bank trees framing approach bridge
      [-6.8, 28.5, 'banyan', 1.26],
      [6.8, 28.2, 'banyan', 1.22],
      [-12.4, 29.4, 'cypress', 1.1],
      [12.8, 29.0, 'cypress', 1.12],
    ];

    curated.forEach(([x, z, kind, scale]) => {
      const entry: TreeSpot = { x, y: getTerrainHeight(x, z), z, scale, rotY: rand() * Math.PI * 2, kind, shade: rand() };
      if (kind === 'banyan') bList.push(entry);
      else cList.push(entry);
    });

    // Organic valley forest ring surrounding the city
    const extraTarget = Math.round(48 * density);
    let tries = 0;
    while (bList.length + cList.length < curated.length + extraTarget && tries < 900) {
      tries++;
      const x = (rand() - 0.5) * 76;
      const z = (rand() - 0.5) * 74;
      if (Math.hypot(x, z) > 40) continue;
      if (isInsideMonumentPad(x, z, 2.0)) continue;
      if (Math.abs(z - getRiverCenterZ(x)) < RIVER_HALF_WIDTH + 2.4) continue;
      // Keep southern front camera sightline to Rajya Dwar & bridge open!
      if (z > 10 && Math.abs(x) < 6.0) continue;
      if (bList.some((t) => Math.hypot(t.x - x, t.z - z) < 3.1)) continue;
      if (cList.some((t) => Math.hypot(t.x - x, t.z - z) < 2.6)) continue;

      const kind: 'banyan' | 'cypress' = rand() > 0.36 ? 'banyan' : 'cypress';
      const entry: TreeSpot = {
        x,
        y: getTerrainHeight(x, z),
        z,
        scale: 0.78 + rand() * 0.65,
        rotY: rand() * Math.PI * 2,
        kind,
        shade: rand(),
      };
      if (kind === 'banyan') bList.push(entry);
      else cList.push(entry);
    }

    // Garden shrubs & flowering hedges
    const bushTarget = Math.round(62 * density);
    tries = 0;
    while (shList.length < bushTarget && tries < 700) {
      tries++;
      const x = (rand() - 0.5) * 62;
      const z = (rand() - 0.5) * 58;
      if (isInsideMonumentPad(x, z, 0.8)) continue;
      if (Math.abs(z - getRiverCenterZ(x)) < RIVER_HALF_WIDTH + 1.6) continue;
      shList.push({
        x,
        y: getTerrainHeight(x, z),
        z,
        s: 0.38 + rand() * 0.42,
        shade: rand(),
      });
    }

    // Weathered natural boulders along riverbanks & distant hills
    const rockTarget = Math.round(38 * density);
    tries = 0;
    while (rList.length < rockTarget && tries < 500) {
      tries++;
      const x = (rand() - 0.5) * 66;
      const z = rand() < 0.55
        ? getRiverCenterZ(x) + (rand() > 0.5 ? 1 : -1) * (RIVER_HALF_WIDTH + 0.7 + rand() * 1.4)
        : (rand() - 0.5) * 62;
      if (isInsideMonumentPad(x, z, 0.6)) continue;
      if (Math.abs(x) < 4.2 && Math.abs(z - getRiverCenterZ(x)) < 6) continue;
      const s = 0.35 + rand() * 0.65;
      rList.push({
        x,
        y: getTerrainHeight(x, z) + s * 0.14,
        z,
        sx: s * (0.9 + rand() * 0.5),
        sy: s * (0.55 + rand() * 0.35),
        sz: s * (0.85 + rand() * 0.4),
        rotY: rand() * Math.PI * 2,
      });
    }

    return { banyans: bList, cypresses: cList, bushes: shList, rocks: rList };
  }, [density]);

  const allTrees = useMemo(() => [...banyans, ...cypresses], [banyans, cypresses]);

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    const col = new THREE.Color();

    if (trunkRef.current) {
      allTrees.forEach((t, i) => {
        const th = (t.kind === 'banyan' ? 1.8 : 1.5) * t.scale;
        dummy.position.set(t.x, t.y + th * 0.45, t.z);
        dummy.rotation.set(0, t.rotY, 0);
        dummy.scale.set(
          (t.kind === 'banyan' ? 0.28 : 0.14) * t.scale,
          th,
          (t.kind === 'banyan' ? 0.28 : 0.14) * t.scale
        );
        dummy.updateMatrix();
        trunkRef.current!.setMatrixAt(i, dummy.matrix);
        col.set(t.shade > 0.5 ? '#61432b' : '#4f3522');
        trunkRef.current!.setColorAt(i, col);
      });
      trunkRef.current.instanceMatrix.needsUpdate = true;
      if (trunkRef.current.instanceColor) trunkRef.current.instanceColor.needsUpdate = true;
    }

    if (banyanMainRef.current && banyanSubRef.current) {
      const pal = ['#3d6b34', '#4d7a3c', '#345e2e', '#58823f'];
      banyans.forEach((t, i) => {
        dummy.position.set(t.x, t.y + 2.35 * t.scale, t.z);
        dummy.rotation.set(0, t.rotY, 0);
        dummy.scale.set(1.85 * t.scale, 1.05 * t.scale, 1.72 * t.scale);
        dummy.updateMatrix();
        banyanMainRef.current!.setMatrixAt(i, dummy.matrix);

        dummy.position.set(
          t.x + Math.cos(t.rotY) * 0.9 * t.scale,
          t.y + 2.1 * t.scale,
          t.z + Math.sin(t.rotY) * 0.9 * t.scale
        );
        dummy.scale.set(1.12 * t.scale, 0.78 * t.scale, 1.12 * t.scale);
        dummy.updateMatrix();
        banyanSubRef.current!.setMatrixAt(i, dummy.matrix);

        col.set(pal[Math.floor(t.shade * pal.length) % pal.length]);
        banyanMainRef.current!.setColorAt(i, col);
        col.offsetHSL(0.01, 0, 0.03);
        banyanSubRef.current!.setColorAt(i, col);
      });
      banyanMainRef.current.instanceMatrix.needsUpdate = true;
      banyanSubRef.current.instanceMatrix.needsUpdate = true;
      if (banyanMainRef.current.instanceColor) banyanMainRef.current.instanceColor.needsUpdate = true;
      if (banyanSubRef.current.instanceColor) banyanSubRef.current.instanceColor.needsUpdate = true;
    }

    if (cypressRef.current) {
      const pal = ['#2f5832', '#386438', '#274d2c'];
      cypresses.forEach((t, i) => {
        dummy.position.set(t.x, t.y + 2.65 * t.scale, t.z);
        dummy.rotation.set(0, t.rotY, 0);
        dummy.scale.set(0.62 * t.scale, 3.3 * t.scale, 0.62 * t.scale);
        dummy.updateMatrix();
        cypressRef.current!.setMatrixAt(i, dummy.matrix);
        col.set(pal[Math.floor(t.shade * pal.length) % pal.length]);
        cypressRef.current!.setColorAt(i, col);
      });
      cypressRef.current.instanceMatrix.needsUpdate = true;
      if (cypressRef.current.instanceColor) cypressRef.current.instanceColor.needsUpdate = true;
    }

    if (bushRef.current) {
      const pal = ['#497036', '#56803e', '#3e622e'];
      bushes.forEach((b, i) => {
        dummy.position.set(b.x, b.y + b.s * 0.42, b.z);
        dummy.rotation.set(0, b.shade * Math.PI * 2, 0);
        dummy.scale.set(b.s * 1.15, b.s * 0.72, b.s);
        dummy.updateMatrix();
        bushRef.current!.setMatrixAt(i, dummy.matrix);
        col.set(pal[Math.floor(b.shade * pal.length) % pal.length]);
        bushRef.current!.setColorAt(i, col);
      });
      bushRef.current.instanceMatrix.needsUpdate = true;
      if (bushRef.current.instanceColor) bushRef.current.instanceColor.needsUpdate = true;
    }

    if (rockRef.current) {
      rocks.forEach((r, i) => {
        dummy.position.set(r.x, r.y, r.z);
        dummy.rotation.set(0, r.rotY, 0);
        dummy.scale.set(r.sx, r.sy, r.sz);
        dummy.updateMatrix();
        rockRef.current!.setMatrixAt(i, dummy.matrix);
        col.set('#887f72');
        rockRef.current!.setColorAt(i, col);
      });
      rockRef.current.instanceMatrix.needsUpdate = true;
      if (rockRef.current.instanceColor) rockRef.current.instanceColor.needsUpdate = true;
    }
  }, [allTrees, banyans, cypresses, bushes, rocks]);

  useFrame((state) => {
    const f = smoothFactor(timeState.factor);
    // Smoothly dim foliage & rock materials with twilight without rebuilding instance buffers
    [banyanMainRef, banyanSubRef, cypressRef, bushRef, rockRef].forEach((ref) => {
      const mat = ref.current?.material as THREE.MeshStandardMaterial | undefined;
      if (mat) {
        mat.color.copy(foliageNight).lerp(foliageDay, f);
      }
    });

    if (birdsRef.current) {
      birdsRef.current.visible = f > 0.12;
      birdMat.opacity = Math.max(0, (f - 0.12) / 0.88);
      const t = state.clock.elapsedTime;
      birdsRef.current.children.forEach((bird, idx) => {
        const a = t * (0.14 + idx * 0.025) + idx * 1.4;
        const rad = 16 + (idx % 3) * 7;
        bird.position.set(
          Math.cos(a) * rad,
          14.5 + Math.sin(t * 0.7 + idx) * 1.2 + (idx % 2) * 2.2,
          Math.sin(a) * rad - 6
        );
        bird.rotation.y = -a + Math.PI / 2;
        bird.rotation.z = Math.sin(t * 6 + idx * 2) * 0.25;
      });
    }
  });

  return (
    <group name="valley-nature-and-birds">
      <instancedMesh ref={trunkRef} args={[undefined, undefined, allTrees.length]} castShadow receiveShadow>
        <cylinderGeometry args={[0.55, 1.0, 1, 7]} />
        <meshStandardMaterial roughness={0.94} />
      </instancedMesh>
      <instancedMesh ref={banyanMainRef} args={[undefined, undefined, banyans.length]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1, 1]} />
        <meshStandardMaterial roughness={0.88} flatShading />
      </instancedMesh>
      <instancedMesh ref={banyanSubRef} args={[undefined, undefined, banyans.length]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1, 1]} />
        <meshStandardMaterial roughness={0.88} flatShading />
      </instancedMesh>
      <instancedMesh ref={cypressRef} args={[undefined, undefined, cypresses.length]} castShadow receiveShadow>
        <coneGeometry args={[1, 1, 7]} />
        <meshStandardMaterial roughness={0.88} flatShading />
      </instancedMesh>
      <instancedMesh ref={bushRef} args={[undefined, undefined, bushes.length]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial roughness={0.92} flatShading />
      </instancedMesh>
      <instancedMesh ref={rockRef} args={[undefined, undefined, rocks.length]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial roughness={0.94} flatShading />
      </instancedMesh>

      {/* Serene soaring birds gliding peacefully across the sky (softly fade at dusk) */}
      <group ref={birdsRef}>
        {[0, 1, 2, 3, 4].map((idx) => (
          <group key={idx} scale={0.65}>
            <mesh rotation={[0, 0, 0.3]} position={[-0.3, 0, 0]} material={birdMat}>
              <boxGeometry args={[0.62, 0.04, 0.14]} />
            </mesh>
            <mesh rotation={[0, 0, -0.3]} position={[0.3, 0, 0]} material={birdMat}>
              <boxGeometry args={[0.62, 0.04, 0.14]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
};
