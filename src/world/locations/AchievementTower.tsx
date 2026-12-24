import React, { useMemo } from 'react';
import { LOCATION_MAP } from '../../data/locations';
import { ACHIEVEMENTS } from '../../data/achievements';
import { useWorldStore } from '../../store/worldStore';
import {
  getFlagstoneTexture,
  getMarbleTexture,
  getSandstoneTexture,
  getSteleTexture,
} from '../textures';
import {
  BrassLamp,
  CarvedPillar,
  ChhatriDome,
  SandstoneStairs,
} from '../architecture/IndianArchKit';
import { LocationMarker } from './LocationMarker';

/**
 * DESTINATION 5 — VIJAY MANDAP (Achievements & Royal Assembly Palace)
 * Crowning the highest northern acropolis terrace with a grand ceremonial staircase,
 * cream marble & warm sandstone colonnade, tall central dome with gold kalasha,
 * four corner chhatris, and three commemorative honour steles.
 */
export const AchievementTower: React.FC = () => {
  const loc = LOCATION_MAP.tower;
  const focusLocation = useWorldStore((s) => s.focusLocation);
  const setHoveredLocation = useWorldStore((s) => s.setHoveredLocation);
  const openLightbox = useWorldStore((s) => s.openLightbox);

  const marbleTex = useMemo(() => getMarbleTexture(3, 2), []);
  const warmTex = useMemo(() => getSandstoneTexture('warm', 3, 2), []);
  const redTex = useMemo(() => getSandstoneTexture('red', 3, 1), []);
  const flagTex = useMemo(() => getFlagstoneTexture(5, 4), []);

  const honourTextures = useMemo(
    () =>
      ACHIEVEMENTS.map((a, i) =>
        getSteleTexture(
          a.title.replace('Smart India Hackathon ', 'SIH '),
          a.date,
          i === 0 ? 'WINNER' : i === 1 ? '9TH RANK' : 'ZONAL'
        )
      ),
    []
  );

  return (
    <group
      position={[loc.position.x, loc.position.y, loc.position.z]}
      name="vijay-mandap-assembly-hall"
      onClick={(e) => {
        e.stopPropagation();
        focusLocation('tower');
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        setHoveredLocation('tower');
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
        setHoveredLocation(null);
      }}
    >
      {/* Monumental tiered acropolis plinth rising proudly above valley */}
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[14.4, 0.6, 11.4]} />
        <meshStandardMaterial map={redTex} roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
        <boxGeometry args={[12.8, 0.55, 9.8]} />
        <meshStandardMaterial map={flagTex} roughness={0.88} />
      </mesh>

      {/* Grand ceremonial sandstone approach staircase */}
      <SandstoneStairs position={[0, -2.0, 5.7]} width={4.8} height={3.1} depth={4.2} steps={10} />

      {/* Outer royal colonnade hall in carved cream marble */}
      {[-4.6, -2.2, 2.2, 4.6].map((x, i) => (
        <React.Fragment key={i}>
          <CarvedPillar position={[x, 1.12, 3.3]} height={3.8} radius={0.24} material="marble" />
          <CarvedPillar position={[x, 1.12, -3.3]} height={3.8} radius={0.24} material="marble" />
        </React.Fragment>
      ))}

      {/* Back solid sanctuary wall with warm red sandstone band */}
      <mesh position={[0, 3.05, -3.45]} castShadow receiveShadow>
        <boxGeometry args={[10.6, 3.85, 0.65]} />
        <meshStandardMaterial map={warmTex} roughness={0.84} />
      </mesh>

      {/* Royal roof entablature */}
      <mesh position={[0, 5.15, 0]} castShadow receiveShadow>
        <boxGeometry args={[11.6, 0.52, 8.2]} />
        <meshStandardMaterial map={marbleTex} roughness={0.78} />
      </mesh>
      <mesh position={[0, 4.86, 0]} castShadow>
        <boxGeometry args={[12.4, 0.16, 9.0]} />
        <meshStandardMaterial color="#915136" roughness={0.84} />
      </mesh>

      {/* Majestic Grand Central Ribbed Marble Dome + Muted Gold Kalasha */}
      <mesh position={[0, 5.95, -0.2]} castShadow receiveShadow>
        <cylinderGeometry args={[2.55, 2.75, 1.15, 20]} />
        <meshStandardMaterial map={warmTex} roughness={0.8} />
      </mesh>
      <mesh position={[0, 6.45, -0.2]} scale={[1, 0.94, 1]} castShadow>
        <sphereGeometry args={[2.7, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
        <meshStandardMaterial map={marbleTex} roughness={0.68} metalness={0.06} />
      </mesh>
      {/* Inverted lotus cap & antique gold spire */}
      <mesh position={[0, 9.05, -0.2]} castShadow>
        <coneGeometry args={[0.72, 0.52, 16]} />
        <meshStandardMaterial color="#c99a45" roughness={0.35} metalness={0.72} />
      </mesh>
      <mesh position={[0, 9.52, -0.2]}>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshStandardMaterial color="#c99a45" roughness={0.32} metalness={0.76} />
      </mesh>
      <mesh position={[0, 10.02, -0.2]}>
        <coneGeometry args={[0.1, 0.72, 10]} />
        <meshStandardMaterial color="#c99a45" roughness={0.32} metalness={0.78} />
      </mesh>

      {/* Four Corner Chhatris */}
      {[
        [-4.6, -2.9],
        [4.6, -2.9],
        [-4.6, 2.9],
        [4.6, 2.9],
      ].map(([cx, cz], i) => (
        <ChhatriDome key={i} position={[cx, 5.4, cz]} scale={0.74} domeMaterial="marble" pillarCount={4} />
      ))}

      {/* Three Elevated Honour Display Steles (clicking opens certificate lightbox!) */}
      {ACHIEVEMENTS.map((ach, idx) => (
        <group
          key={ach.id}
          position={[-2.4 + idx * 2.4, 1.12, -1.6]}
          onClick={(e) => {
            e.stopPropagation();
            focusLocation('tower');
            openLightbox({
              title: ach.title,
              subtitle: `${ach.subtitle} · ${ach.date}`,
              imageUrl: ach.certificateUrl ?? ach.photoUrl,
              placeholderNote: ach.placeholderNote,
            });
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
          }}
        >
          <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.5, 0.7, 0.7]} />
            <meshStandardMaterial map={redTex} roughness={0.85} />
          </mesh>
          <mesh position={[0, 1.5, 0]} castShadow>
            <boxGeometry args={[1.38, 1.7, 0.22]} />
            <meshStandardMaterial map={marbleTex} roughness={0.72} />
          </mesh>
          <mesh position={[0, 1.55, 0.12]}>
            <planeGeometry args={[1.2, 1.48]} />
            <meshStandardMaterial map={honourTextures[idx]} roughness={0.58} />
          </mesh>
        </group>
      ))}

      {/* Flanking ceremonial lamps on the grand stairs */}
      <BrassLamp position={[-2.6, 1.12, 4.4]} scale={0.95} />
      <BrassLamp position={[2.6, 1.12, 4.4]} scale={0.95} />

      <LocationMarker location={loc} />
    </group>
  );
};
