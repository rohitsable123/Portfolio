import React, { useMemo } from 'react';
import { getFlagstoneTexture } from './textures';
import { getTerrainHeight } from './terrain';

interface CausewayDef {
  id: string;
  x: number;
  z: number;
  w: number;
  d: number;
  rotY?: number;
}

/**
 * Dressed sandstone royal causeways & flagged walkways linking all six
 * architectural destinations cohesively around the central stepwell plaza.
 */
export const Pathways: React.FC = () => {
  const flagTex = useMemo(() => getFlagstoneTexture(3, 1), []);

  const causeways: CausewayDef[] = [
    // Rajya Dwar south approach to bridge
    { id: 'bridge-dwar', x: 0, z: 15.2, w: 4.8, d: 3.4 },
    // Rajya Dwar north to central Baoli courtyard
    { id: 'dwar-baoli', x: 0, z: 5.7, w: 4.8, d: 3.8 },
    // Central Baoli west to Shilpa Mandap (Projects)
    { id: 'baoli-shilpa', x: -8.6, z: -2.0, w: 4.8, d: 3.2 },
    // Central Baoli east to Vidya Kendra (Skills)
    { id: 'baoli-vidya', x: 8.6, z: -2.0, w: 4.8, d: 3.2 },
    // Central Baoli north-west to Gurukul (Education)
    { id: 'baoli-gurukul', x: -7.5, z: -10.8, w: 2.8, d: 10.6, rotY: 0.62 },
    // Central Baoli north-east to Vijay Mandap staircase approach
    { id: 'baoli-vijay', x: 3.8, z: -11.0, w: 3.8, d: 9.2, rotY: -0.44 },
    // Rajya Dwar east promenade to Sampark Dwar (Contact)
    { id: 'dwar-sampark', x: 7.4, z: 11.8, w: 9.6, d: 2.9, rotY: -0.22 },
  ];

  return (
    <group name="sandstone-causeways">
      {causeways.map((cw) => {
        const y = Math.max(0.05, getTerrainHeight(cw.x, cw.z) + 0.04);
        return (
          <group
            key={cw.id}
            position={[cw.x, y, cw.z]}
            rotation={[0, cw.rotY ?? 0, 0]}
          >
            <mesh receiveShadow>
              <boxGeometry args={[cw.w, 0.14, cw.d]} />
              <meshStandardMaterial map={flagTex} roughness={0.9} />
            </mesh>
            {/* Subtle raised sandstone border kerb */}
            <mesh position={[0, 0.05, -cw.d / 2 + 0.12]}>
              <boxGeometry args={[cw.w, 0.16, 0.22]} />
              <meshStandardMaterial color="#9e7b56" roughness={0.9} />
            </mesh>
            <mesh position={[0, 0.05, cw.d / 2 - 0.12]}>
              <boxGeometry args={[cw.w, 0.16, 0.22]} />
              <meshStandardMaterial color="#9e7b56" roughness={0.9} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};
