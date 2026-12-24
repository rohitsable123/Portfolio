import React, { useMemo } from 'react';
import { LOCATION_MAP } from '../../data/locations';
import { EDUCATION } from '../../data/profile';
import { useWorldStore } from '../../store/worldStore';
import {
  getFlagstoneTexture,
  getSandstoneTexture,
  getSteleTexture,
  getTerracottaTexture,
} from '../textures';
import { BrassLamp, CarvedPillar } from '../architecture/IndianArchKit';
import { LocationMarker } from './LocationMarker';

/**
 * DESTINATION 4 — GURUKUL (Education & Learning Journey)
 * Peaceful garden courtyard framed by twin traditional wooden-pillared study
 * pavilions with warm terracotta hipped roofs, stepped garden pond, and
 * three carved stone chronicle tablets (B.E. 9.06 CGPA, HSC, SSC).
 */
export const KnowledgeArchive: React.FC = () => {
  const loc = LOCATION_MAP.archive;
  const focusLocation = useWorldStore((s) => s.focusLocation);
  const setHoveredLocation = useWorldStore((s) => s.setHoveredLocation);

  const flagTex = useMemo(() => getFlagstoneTexture(4, 4), []);
  const warmTex = useMemo(() => getSandstoneTexture('warm', 2, 1), []);
  const roofTex = useMemo(() => getTerracottaTexture(3, 2), []);

  const eduTextures = useMemo(
    () =>
      EDUCATION.map((edu) =>
        getSteleTexture(
          edu.id === 'be-ce' ? 'B.E. Comp. Eng.' : edu.id.toUpperCase(),
          edu.scoreLabel,
          edu.scoreValue
        )
      ),
    []
  );

  return (
    <group
      position={[loc.position.x, loc.position.y, loc.position.z]}
      name="gurukul-garden-sanctuary"
      onClick={(e) => {
        e.stopPropagation();
        focusLocation('archive');
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        setHoveredLocation('archive');
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
        setHoveredLocation(null);
      }}
    >
      {/* Serene courtyard plinth */}
      <mesh position={[0, 0.22, 0]} receiveShadow castShadow>
        <boxGeometry args={[12.2, 0.44, 10.6]} />
        <meshStandardMaterial map={flagTex} roughness={0.92} />
      </mesh>

      {/* Main northern wooden-pillar Gurukul learning hall */}
      <group position={[0, 0.44, -2.55]}>
        <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
          <boxGeometry args={[8.4, 0.32, 3.6]} />
          <meshStandardMaterial map={warmTex} roughness={0.88} />
        </mesh>
        {[-3.4, -1.1, 1.1, 3.4].map((x, i) => (
          <React.Fragment key={i}>
            <CarvedPillar position={[x, 0.32, 1.25]} height={2.55} radius={0.16} material="wood" />
            <CarvedPillar position={[x, 0.32, -1.25]} height={2.55} radius={0.16} material="wood" />
          </React.Fragment>
        ))}
        {/* Sloping hipped terracotta roof */}
        <mesh position={[0, 3.55, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1.38, 0.62, 0.72]} castShadow>
          <coneGeometry args={[4.9, 2.2, 4]} />
          <meshStandardMaterial map={roofTex} roughness={0.84} />
        </mesh>
        {/* Warm wooden ridge crest */}
        <mesh position={[0, 4.24, 0]}>
          <boxGeometry args={[5.4, 0.14, 0.18]} />
          <meshStandardMaterial color="#8c5a34" roughness={0.8} />
        </mesh>
      </group>

      {/* Quiet side reading pavilion (west) */}
      <group position={[-4.2, 0.44, 1.9]} rotation={[0, Math.PI / 2, 0]}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.6, 0.28, 2.8]} />
          <meshStandardMaterial map={warmTex} roughness={0.88} />
        </mesh>
        {[-1.7, 1.7].map((x, i) => (
          <React.Fragment key={i}>
            <CarvedPillar position={[x, 0.28, 0.95]} height={2.2} radius={0.14} material="wood" />
            <CarvedPillar position={[x, 0.28, -0.95]} height={2.2} radius={0.14} material="wood" />
          </React.Fragment>
        ))}
        <mesh position={[0, 3.0, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1.2, 0.55, 0.8]} castShadow>
          <coneGeometry args={[3.1, 1.8, 4]} />
          <meshStandardMaterial map={roofTex} roughness={0.84} />
        </mesh>
      </group>

      {/* Three carved stone academic chronicle tablets displaying exact scores */}
      {EDUCATION.map((edu, idx) => (
        <group key={edu.id} position={[-2.1 + idx * 2.1, 0.44, 0.2]}>
          <mesh position={[0, 0.95, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.4, 1.9, 0.26]} />
            <meshStandardMaterial map={warmTex} roughness={0.84} />
          </mesh>
          <mesh position={[0, 1.05, 0.14]}>
            <planeGeometry args={[1.18, 1.48]} />
            <meshStandardMaterial map={eduTextures[idx]} roughness={0.62} />
          </mesh>
        </group>
      ))}

      {/* Peaceful stepped garden water tank (east foreground) */}
      <group position={[3.35, 0.44, 2.1]}>
        <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 0.32, 3.1]} />
          <meshStandardMaterial map={warmTex} roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.34, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.7, 2.4]} />
          <meshPhysicalMaterial color="#3b8ea8" roughness={0.08} clearcoat={0.85} />
        </mesh>
      </group>

      <BrassLamp position={[-2.6, 0.44, 3.8]} />
      <BrassLamp position={[0.6, 0.44, 3.8]} />

      <LocationMarker location={loc} />
    </group>
  );
};
