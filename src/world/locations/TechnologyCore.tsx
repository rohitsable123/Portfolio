import React, { useMemo } from 'react';
import { LOCATION_MAP } from '../../data/locations';
import { SKILL_CATEGORIES } from '../../data/skills';
import { useWorldStore } from '../../store/worldStore';
import {
  getFlagstoneTexture,
  getMarbleTexture,
  getSandstoneTexture,
  getSteleTexture,
  getTerracottaTexture,
  getWoodTexture,
} from '../textures';
import {
  BrassLamp,
  CarvedPillar,
  ChhatriDome,
  SandstoneStairs,
} from '../architecture/IndianArchKit';
import { LocationMarker } from './LocationMarker';

/**
 * DESTINATION 3 — VIDYA KENDRA (Technology & Skills Courtyard)
 * U-shaped ancient Indian knowledge centre with pillared colonnades, teak doors,
 * central carved marble lotus basin, and 7 interactive stone category steles.
 */
export const TechnologyCore: React.FC = () => {
  const loc = LOCATION_MAP.core;
  const selectedSkillId = useWorldStore((s) => s.selectedSkillId);
  const focusLocation = useWorldStore((s) => s.focusLocation);
  const setHoveredLocation = useWorldStore((s) => s.setHoveredLocation);

  const warmTex = useMemo(() => getSandstoneTexture('warm', 3, 2), []);
  const flagTex = useMemo(() => getFlagstoneTexture(5, 4), []);
  const marbleTex = useMemo(() => getMarbleTexture(2, 2), []);
  const roofTex = useMemo(() => getTerracottaTexture(4, 2), []);
  const woodTex = useMemo(() => getWoodTexture(1, 2), []);

  const activeCategoryId = useMemo(() => {
    if (!selectedSkillId) return null;
    const cat = SKILL_CATEGORIES.find((c) =>
      c.skills.some((s) => s.id === selectedSkillId)
    );
    return cat?.id ?? null;
  }, [selectedSkillId]);

  const steleTextures = useMemo(
    () =>
      SKILL_CATEGORIES.map((c) =>
        getSteleTexture(c.shortName, 'Skill Domain', `${c.skills.length}`)
      ),
    []
  );

  return (
    <group
      position={[loc.position.x, loc.position.y, loc.position.z]}
      name="vidya-kendra-courtyard"
      onClick={(e) => {
        e.stopPropagation();
        focusLocation('core');
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        setHoveredLocation('core');
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
        setHoveredLocation(null);
      }}
    >
      {/* Courtyard platform */}
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[12.4, 0.6, 10.6]} />
        <meshStandardMaterial map={flagTex} roughness={0.9} />
      </mesh>
      <SandstoneStairs position={[-6.2, 0, 0]} rotationY={-Math.PI / 2} width={3.6} height={0.6} depth={1.2} steps={4} />

      {/* U-shaped East, North & South pillared knowledge wings */}
      {/* Eastern main hall backing */}
      <group position={[4.2, 0.6, 0]}>
        <mesh position={[1.1, 1.85, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.9, 3.7, 9.6]} />
          <meshStandardMaterial map={warmTex} roughness={0.86} />
        </mesh>
        {/* Teak wood study hall doors */}
        {[-2.6, 0, 2.6].map((dz, i) => (
          <mesh key={i} position={[0.62, 1.25, dz]}>
            <boxGeometry args={[0.08, 2.35, 1.35]} />
            <meshStandardMaterial map={woodTex} roughness={0.86} />
          </mesh>
        ))}
        {/* Veranda carved pillars */}
        {[-3.6, -1.2, 1.2, 3.6].map((pz, i) => (
          <CarvedPillar key={i} position={[-1.0, 0, pz]} height={3.3} radius={0.2} material="marble" />
        ))}
        <mesh position={[0.0, 3.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 0.45, 10.1]} />
          <meshStandardMaterial map={roofTex} roughness={0.84} />
        </mesh>
        <ChhatriDome position={[0.1, 3.78, 0]} scale={0.9} domeMaterial="marble" pillarCount={8} />
      </group>

      {/* North & South colonnade cloister wings */}
      {[-4.05, 4.05].map((wz, idx) => (
        <group key={idx} position={[-0.6, 0.6, wz]}>
          <mesh position={[0, 1.65, idx === 0 ? -0.65 : 0.65]} castShadow receiveShadow>
            <boxGeometry args={[8.2, 3.3, 0.6]} />
            <meshStandardMaterial map={warmTex} roughness={0.86} />
          </mesh>
          {[-3.0, -0.8, 1.4].map((px, pi) => (
            <CarvedPillar
              key={pi}
              position={[px, 0, idx === 0 ? 0.85 : -0.85]}
              height={3.0}
              radius={0.18}
            />
          ))}
          <mesh position={[0, 3.22, 0]} castShadow receiveShadow>
            <boxGeometry args={[8.5, 0.4, 2.4]} />
            <meshStandardMaterial map={roofTex} roughness={0.84} />
          </mesh>
        </group>
      ))}

      {/* Central carved marble courtyard platform & serene water basin */}
      <mesh position={[-0.8, 0.72, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.0, 2.2, 0.24, 8]} />
        <meshStandardMaterial map={marbleTex} roughness={0.78} />
      </mesh>
      <mesh position={[-0.8, 0.86, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.45, 24]} />
        <meshPhysicalMaterial color="#3b8da8" roughness={0.1} clearcoat={0.85} />
      </mesh>

      {/* 7 Interactive Carved Category Steles encircling the courtyard */}
      {SKILL_CATEGORIES.map((cat, idx) => {
        const a = (idx / SKILL_CATEGORIES.length) * Math.PI * 2 + 0.4;
        const r = 2.95;
        const sx = -0.8 + Math.cos(a) * r;
        const sz = Math.sin(a) * r;
        const isActive = activeCategoryId === cat.id;

        return (
          <group key={cat.id} position={[sx, 0.6, sz]} rotation={[0, -a + Math.PI / 2, 0]}>
            <mesh position={[0, 0.8, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.92, 1.6, 0.22]} />
              <meshStandardMaterial
                color={isActive ? '#d9a452' : '#9c7852'}
                emissive={isActive ? '#b45309' : '#000000'}
                emissiveIntensity={isActive ? 0.45 : 0}
                roughness={0.8}
              />
            </mesh>
            <mesh position={[0, 0.92, 0.12]}>
              <planeGeometry args={[0.76, 0.95]} />
              <meshStandardMaterial map={steleTextures[idx]} roughness={0.62} />
            </mesh>
          </group>
        );
      })}

      <BrassLamp position={[-5.4, 0.6, -2.2]} />
      <BrassLamp position={[-5.4, 0.6, 2.2]} />

      <LocationMarker location={loc} />
    </group>
  );
};
