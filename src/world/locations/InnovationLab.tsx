import React, { useMemo } from 'react';
import { LOCATION_MAP } from '../../data/locations';
import { PROJECTS } from '../../data/projects';
import { useWorldStore } from '../../store/worldStore';
import {
  getFlagstoneTexture,
  getProjectPlateTexture,
  getSandstoneTexture,
  getTerracottaTexture,
} from '../textures';
import {
  BrassLamp,
  CarvedPillar,
  ChhatriDome,
  SandstoneStairs,
} from '../architecture/IndianArchKit';
import { LocationMarker } from './LocationMarker';

/**
 * DESTINATION 2 — SHILPA MANDAP (Projects Exhibition Hall)
 * Expansive open-sided carved pillared sandstone hall housing 6 individual
 * exhibition plinths with framed project plates for all six real projects.
 */
export const InnovationLab: React.FC = () => {
  const loc = LOCATION_MAP.lab;
  const selectedProjectId = useWorldStore((s) => s.selectedProjectId);
  const selectedSkillId = useWorldStore((s) => s.selectedSkillId);
  const focusLocation = useWorldStore((s) => s.focusLocation);
  const setHoveredLocation = useWorldStore((s) => s.setHoveredLocation);
  const setSelectedProjectId = useWorldStore((s) => s.setSelectedProjectId);

  const warmTex = useMemo(() => getSandstoneTexture('warm', 3, 2), []);
  const redTex = useMemo(() => getSandstoneTexture('red', 3, 2), []);
  const flagTex = useMemo(() => getFlagstoneTexture(5, 4), []);
  const roofTex = useMemo(() => getTerracottaTexture(4, 3), []);

  const plateTextures = useMemo(
    () =>
      PROJECTS.map((p) =>
        getProjectPlateTexture(p.name, p.category, p.badge, p.accentColor)
      ),
    []
  );

  // Outer colonnade pillars around open exhibition hall
  const pillarCoords = useMemo<[number, number][]>(() => {
    const coords: [number, number][] = [];
    for (const x of [-5.2, -1.8, 1.8, 5.2]) {
      for (const z of [-4.2, 4.2]) coords.push([x, z]);
    }
    for (const z of [-1.4, 1.4]) {
      coords.push([-5.2, z], [5.2, z]);
    }
    return coords;
  }, []);

  // 6 dedicated exhibition kiosks inside two clear aisles of Shilpa Mandap
  const kioskSpots: [number, number, number][] = [
    [-3.1, -2.0, Math.PI * 0.5],
    [-3.1, 0.0, Math.PI * 0.5],
    [-3.1, 2.0, Math.PI * 0.5],
    [3.1, -2.0, Math.PI * 0.5],
    [3.1, 0.0, Math.PI * 0.5],
    [3.1, 2.0, Math.PI * 0.5],
  ];

  return (
    <group
      position={[loc.position.x, loc.position.y, loc.position.z]}
      name="shilpa-mandap-exhibition"
      onClick={(e) => {
        e.stopPropagation();
        focusLocation('lab');
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        setHoveredLocation('lab');
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
        setHoveredLocation(null);
      }}
    >
      {/* Grand carved jagati foundation platform */}
      <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[12.8, 0.7, 10.6]} />
        <meshStandardMaterial map={flagTex} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.14, 0]} receiveShadow>
        <boxGeometry args={[13.4, 0.28, 11.2]} />
        <meshStandardMaterial map={redTex} roughness={0.88} />
      </mesh>

      {/* Eastern entrance staircase facing Central Baoli plaza */}
      <SandstoneStairs position={[6.4, 0, 0]} rotationY={Math.PI / 2} width={3.6} height={0.7} depth={1.4} steps={4} />

      {/* Ornate carved sandstone colonnade pillars */}
      {pillarCoords.map(([px, pz], i) => (
        <CarvedPillar key={i} position={[px, 0.7, pz]} height={3.55} radius={0.23} />
      ))}

      {/* Entablature lintels supporting the high mandapa roof */}
      <mesh position={[0, 4.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[11.6, 0.44, 9.6]} />
        <meshStandardMaterial map={warmTex} roughness={0.84} />
      </mesh>
      {/* Overhanging carved chhajja eaves around perimeter */}
      <mesh position={[0, 4.22, 0]} castShadow>
        <boxGeometry args={[12.5, 0.14, 10.5]} />
        <meshStandardMaterial color="#8f5035" roughness={0.84} />
      </mesh>

      {/* Tiered stepped traditional mandapa pyramidal roof */}
      <mesh position={[0, 5.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[9.4, 0.75, 7.6]} />
        <meshStandardMaterial map={roofTex} roughness={0.84} />
      </mesh>
      <mesh position={[0, 5.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[6.4, 0.65, 5.0]} />
        <meshStandardMaterial map={warmTex} roughness={0.82} />
      </mesh>
      <ChhatriDome position={[0, 6.08, 0]} scale={1.15} domeMaterial="marble" pillarCount={8} />

      {/* Four ornate corner chhatri kiosks */}
      {[
        [-4.9, -3.9],
        [4.9, -3.9],
        [-4.9, 3.9],
        [4.9, 3.9],
      ].map(([cx, cz], i) => (
        <ChhatriDome key={i} position={[cx, 4.67, cz]} scale={0.58} domeMaterial="red" pillarCount={4} />
      ))}

      {/* SIX INDIVIDUAL PROJECT EXHIBITION KIOSKS inside the pillared hall */}
      {PROJECTS.map((project, idx) => {
        const [kx, kz, rot] = kioskSpots[idx];
        const isSelected = selectedProjectId === project.id;
        const matchesSkill =
          selectedSkillId !== null && project.skillIds.includes(selectedSkillId);

        return (
          <group
            key={project.id}
            position={[kx, 0.7, kz]}
            rotation={[0, rot, 0]}
            onClick={(e) => {
              e.stopPropagation();
              focusLocation('lab');
              setSelectedProjectId(project.id);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
            }}
          >
            {/* Carved stone display plinth */}
            <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.45, 1.1, 0.56]} />
              <meshStandardMaterial map={warmTex} roughness={0.84} />
            </mesh>
            {/* Highlight bronze rim when selected or skill-filtered */}
            <mesh position={[0, 1.12, 0]}>
              <boxGeometry args={[1.55, 0.08, 0.64]} />
              <meshStandardMaterial
                color={isSelected || matchesSkill ? '#d97706' : '#8c6239'}
                emissive={isSelected || matchesSkill ? '#b45309' : '#000000'}
                emissiveIntensity={isSelected || matchesSkill ? 0.55 : 0}
                roughness={0.4}
                metalness={0.6}
              />
            </mesh>
            {/* Double-sided framed museum plaque displaying real project name */}
            <mesh position={[0, 1.72, 0]} castShadow>
              <boxGeometry args={[1.56, 1.0, 0.12]} />
              <meshStandardMaterial color="#6d4c30" roughness={0.82} />
            </mesh>
            <mesh position={[0, 1.72, 0.07]}>
              <planeGeometry args={[1.44, 0.88]} />
              <meshStandardMaterial map={plateTextures[idx]} roughness={0.6} />
            </mesh>
            <mesh position={[0, 1.72, -0.07]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[1.44, 0.88]} />
              <meshStandardMaterial map={plateTextures[idx]} roughness={0.6} />
            </mesh>
          </group>
        );
      })}

      {/* Warm brass oil lamps flanking the eastern entrance */}
      <BrassLamp position={[5.9, 0.7, -2.2]} />
      <BrassLamp position={[5.9, 0.7, 2.2]} />
      <BrassLamp position={[0, 0.7, -3.5]} scale={0.85} />
      <BrassLamp position={[0, 0.7, 3.5]} scale={0.85} />

      <LocationMarker location={loc} />
    </group>
  );
};
