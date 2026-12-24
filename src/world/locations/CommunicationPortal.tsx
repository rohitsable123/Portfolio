import React, { useMemo } from 'react';
import { LOCATION_MAP } from '../../data/locations';
import { useWorldStore } from '../../store/worldStore';
import { getFlagstoneTexture, getMarbleTexture, getSandstoneTexture } from '../textures';
import {
  BrassLamp,
  CarvedPillar,
  ChhatriDome,
  SandstoneStairs,
} from '../architecture/IndianArchKit';
import { LocationMarker } from './LocationMarker';

/**
 * DESTINATION 6 — SAMPARK DWAR (Contact & Riverfront Pavilion)
 * Elegant open octagonal baradari pavilion and carved riverfront gateway
 * opening onto a scenic sandstone terrace overlooking the winding river.
 */
export const CommunicationPortal: React.FC = () => {
  const loc = LOCATION_MAP.portal;
  const focusLocation = useWorldStore((s) => s.focusLocation);
  const setHoveredLocation = useWorldStore((s) => s.setHoveredLocation);

  const flagTex = useMemo(() => getFlagstoneTexture(4, 3), []);
  const warmTex = useMemo(() => getSandstoneTexture('warm', 2, 2), []);
  const redTex = useMemo(() => getSandstoneTexture('red', 2, 1), []);
  const marbleTex = useMemo(() => getMarbleTexture(2, 2), []);

  const ringPillars = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        return [Math.cos(a) * 2.5, Math.sin(a) * 2.5] as [number, number];
      }),
    []
  );

  return (
    <group
      position={[loc.position.x, loc.position.y, loc.position.z]}
      name="sampark-dwar-riverfront"
      onClick={(e) => {
        e.stopPropagation();
        focusLocation('portal');
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        setHoveredLocation('portal');
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
        setHoveredLocation(null);
      }}
    >
      {/* Riverfront sandstone terrace */}
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
        <boxGeometry args={[9.4, 0.56, 7.6]} />
        <meshStandardMaterial map={flagTex} roughness={0.9} />
      </mesh>
      {/* Stepped stone ghat stairs descending toward the river */}
      <SandstoneStairs position={[0, -0.5, 3.8]} width={3.6} height={1.06} depth={2.1} steps={5} />

      {/* Graceful octagonal open baradari pavilion */}
      <mesh position={[0, 0.72, -0.3]} castShadow receiveShadow>
        <cylinderGeometry args={[2.95, 3.25, 0.34, 8]} />
        <meshStandardMaterial map={marbleTex} roughness={0.8} />
      </mesh>

      {ringPillars.map(([px, pz], i) => (
        <CarvedPillar
          key={i}
          position={[px, 0.88, pz - 0.3]}
          height={2.85}
          radius={0.16}
          material="sandstone"
        />
      ))}

      {/* Overhanging chhajja eave & central domed roof */}
      <mesh position={[0, 3.85, -0.3]} castShadow>
        <cylinderGeometry args={[2.8, 3.45, 0.26, 8]} />
        <meshStandardMaterial map={redTex} roughness={0.84} />
      </mesh>
      <mesh position={[0, 4.18, -0.3]} castShadow>
        <cylinderGeometry args={[2.1, 2.45, 0.45, 16]} />
        <meshStandardMaterial map={warmTex} roughness={0.82} />
      </mesh>
      <mesh position={[0, 4.35, -0.3]} scale={[1, 0.82, 1]} castShadow>
        <sphereGeometry args={[2.18, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
        <meshStandardMaterial map={marbleTex} roughness={0.72} />
      </mesh>
      <mesh position={[0, 6.26, -0.3]}>
        <coneGeometry args={[0.12, 0.65, 8]} />
        <meshStandardMaterial color="#c99a45" roughness={0.35} metalness={0.72} />
      </mesh>

      {/* Flanking miniature courtyard chhatri kiosks */}
      <ChhatriDome position={[-3.4, 0.56, 2.2]} scale={0.54} domeMaterial="red" pillarCount={4} />
      <ChhatriDome position={[3.4, 0.56, 2.2]} scale={0.54} domeMaterial="red" pillarCount={4} />

      {/* Warm brass riverfront lamps */}
      <BrassLamp position={[-2.1, 0.56, 3.4]} scale={0.82} />
      <BrassLamp position={[2.1, 0.56, 3.4]} scale={0.82} />

      <LocationMarker location={loc} />
    </group>
  );
};
