import React, { useMemo } from 'react';
import { LOCATION_MAP } from '../../data/locations';
import { useWorldStore } from '../../store/worldStore';
import { getFlagstoneTexture, getSandstoneTexture, getWoodTexture } from '../textures';
import {
  BrassLamp,
  ChhatriDome,
  JharokhaBalcony,
  SandstoneStairs,
} from '../architecture/IndianArchKit';
import { LocationMarker } from './LocationMarker';

/**
 * DESTINATION 1 — RAJYA DWAR (Introduction & Personal Profile)
 * Grand monumental ancient Indian stone entrance gateway facing the river bridge,
 * with flanking octagonal corner bastions, domed chhatris, jharokha balconies,
 * carved wooden doors, welcoming stairs, and ceremonial oil lamps.
 */
export const CentralHub: React.FC = () => {
  const loc = LOCATION_MAP.hub;
  const focusLocation = useWorldStore((s) => s.focusLocation);
  const setHoveredLocation = useWorldStore((s) => s.setHoveredLocation);
  const setSecretOpen = useWorldStore((s) => s.setSecretOpen);

  const redTex = useMemo(() => getSandstoneTexture('red', 3, 2), []);
  const warmTex = useMemo(() => getSandstoneTexture('warm', 2, 2), []);
  const flagTex = useMemo(() => getFlagstoneTexture(4, 3), []);
  const woodTex = useMemo(() => getWoodTexture(1, 2), []);

  return (
    <group
      position={[loc.position.x, loc.position.y, loc.position.z]}
      name="rajya-dwar-gateway"
      onClick={(e) => {
        e.stopPropagation();
        focusLocation('hub');
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        setHoveredLocation('hub');
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
        setHoveredLocation(null);
      }}
    >
      {/* Welcoming raised sandstone courtyard foundation */}
      <mesh position={[0, 0.25, 0]} receiveShadow castShadow>
        <boxGeometry args={[12.6, 0.5, 8.2]} />
        <meshStandardMaterial map={flagTex} roughness={0.9} />
      </mesh>

      {/* Approach staircases (south & north sides) */}
      <SandstoneStairs position={[0, 0, 4.1]} width={4.8} height={0.5} depth={1.2} steps={4} />
      <SandstoneStairs position={[0, 0, -4.1]} rotationY={Math.PI} width={4.8} height={0.5} depth={1.2} steps={4} />

      {/* Left & Right monumental gateway piers */}
      {[-3.45, 3.45].map((px, i) => (
        <group key={i} position={[px, 0.5, 0]}>
          {/* Solid lower sandstone mass */}
          <mesh position={[0, 2.75, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.3, 5.5, 3.2]} />
            <meshStandardMaterial map={redTex} roughness={0.86} />
          </mesh>
          {/* Warm sandstone horizontal frieze moulding */}
          <mesh position={[0, 2.8, 0]} castShadow>
            <boxGeometry args={[3.48, 0.34, 3.38]} />
            <meshStandardMaterial map={warmTex} roughness={0.82} />
          </mesh>
          <mesh position={[0, 5.38, 0]} castShadow>
            <boxGeometry args={[3.56, 0.38, 3.46]} />
            <meshStandardMaterial map={warmTex} roughness={0.82} />
          </mesh>
          {/* Sloping chhajja eave */}
          <mesh position={[0, 5.65, 1.88]} rotation={[0.35, 0, 0]} castShadow>
            <boxGeometry args={[3.65, 0.14, 0.72]} />
            <meshStandardMaterial color="#915136" roughness={0.84} />
          </mesh>
          {/* Ornamental projecting jharokha balconies */}
          <JharokhaBalcony position={[0, 3.15, 1.6]} />
          <JharokhaBalcony position={[0, 3.15, -1.6]} rotationY={Math.PI} />
        </group>
      ))}

      {/* Upper bridge span above central gateway arch */}
      <mesh position={[0, 4.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.9, 2.0, 3.15]} />
        <meshStandardMaterial map={redTex} roughness={0.86} />
      </mesh>
      {/* Decorative curved cream-sandstone arch surround lintel */}
      <mesh position={[0, 3.55, 1.56]} castShadow>
        <torusGeometry args={[1.65, 0.24, 10, 24, Math.PI]} />
        <meshStandardMaterial map={warmTex} roughness={0.8} />
      </mesh>
      <mesh position={[0, 3.55, -1.56]} castShadow>
        <torusGeometry args={[1.65, 0.24, 10, 24, Math.PI]} />
        <meshStandardMaterial map={warmTex} roughness={0.8} />
      </mesh>
      {/* Open heavy carved teak wooden gate leaves */}
      <mesh position={[-1.45, 2.05, -1.15]} rotation={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[1.28, 3.1, 0.2]} />
        <meshStandardMaterial map={woodTex} roughness={0.86} />
      </mesh>
      <mesh position={[1.45, 2.05, -1.15]} rotation={[0, -0.55, 0]} castShadow>
        <boxGeometry args={[1.28, 3.1, 0.2]} />
        <meshStandardMaterial map={woodTex} roughness={0.86} />
      </mesh>

      {/* Crown parapet & central chhatri pavilion — clicking crown opens subtle secret log */}
      <mesh position={[0, 5.95, 0]} castShadow>
        <boxGeometry args={[10.4, 0.44, 3.45]} />
        <meshStandardMaterial map={warmTex} roughness={0.82} />
      </mesh>
      <group
        onClick={(e) => {
          e.stopPropagation();
          setSecretOpen(true);
        }}
      >
        <ChhatriDome position={[0, 6.17, 0]} scale={1.18} domeMaterial="marble" pillarCount={8} />
      </group>
      <ChhatriDome position={[-3.6, 6.17, 0]} scale={0.78} domeMaterial="sandstone" pillarCount={4} />
      <ChhatriDome position={[3.6, 6.17, 0]} scale={0.78} domeMaterial="sandstone" pillarCount={4} />

      {/* Flanking octagonal bastion corner turrets */}
      {[-5.3, 5.3].map((bx, i) => (
        <group key={i} position={[bx, 0.5, 0]}>
          <mesh position={[0, 2.25, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.98, 1.16, 4.5, 8]} />
            <meshStandardMaterial map={warmTex} roughness={0.85} />
          </mesh>
          <mesh position={[0, 4.55, 0]} castShadow>
            <cylinderGeometry args={[1.18, 1.05, 0.3, 8]} />
            <meshStandardMaterial map={redTex} roughness={0.85} />
          </mesh>
          <ChhatriDome position={[0, 4.7, 0]} scale={0.62} domeMaterial="red" pillarCount={4} />
        </group>
      ))}

      {/* Ceremonial brass oil lamps welcoming visitors */}
      <BrassLamp position={[-2.5, 0.5, 3.25]} />
      <BrassLamp position={[2.5, 0.5, 3.25]} />
      <BrassLamp position={[-2.5, 0.5, -3.25]} />
      <BrassLamp position={[2.5, 0.5, -3.25]} />

      <LocationMarker location={loc} />
    </group>
  );
};
