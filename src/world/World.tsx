import React, { useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OVERVIEW_CAMERA } from '../data/locations';
import { useWorldStore } from '../store/worldStore';
import { useIsMobile, useViewport } from '../hooks/useMediaHooks';
import { Atmosphere } from './Atmosphere';
import { Lighting } from './Lighting';
import { Island } from './Island';
import { NatureProps } from './NatureProps';
import { Pathways } from './Pathways';
import { CameraRig } from './CameraRig';
import { CentralHub } from './locations/CentralHub';
import { InnovationLab } from './locations/InnovationLab';
import { TechnologyCore } from './locations/TechnologyCore';
import { KnowledgeArchive } from './locations/KnowledgeArchive';
import { AchievementTower } from './locations/AchievementTower';
import { CommunicationPortal } from './locations/CommunicationPortal';

const SceneContents: React.FC = () => {
  const setWorldReady = useWorldStore((s) => s.setWorldReady);

  useEffect(() => {
    setWorldReady(true);
  }, [setWorldReady]);

  return (
    <>
      <Atmosphere />
      <Lighting />
      <Island />
      <NatureProps />
      <Pathways />

      {/* Six distinct ancient Indian architectural destinations */}
      <CentralHub />
      <InnovationLab />
      <TechnologyCore />
      <KnowledgeArchive />
      <AchievementTower />
      <CommunicationPortal />

      <CameraRig />
    </>
  );
};

export const World: React.FC = () => {
  const isMobile = useIsMobile();
  const { isPortrait } = useViewport();
  const highQuality = useWorldStore((s) => s.highQuality);
  const recruiterMode = useWorldStore((s) => s.recruiterMode);
  const setFallback2D = useWorldStore((s) => s.setFallback2D);

  return (
    <div
      className="absolute inset-0 w-full h-full touch-none select-none"
      aria-label="Interactive 3D ancient Indian architectural portfolio world"
    >
      <Canvas
        frameloop={recruiterMode ? 'demand' : 'always'}
        shadows={highQuality && !isMobile}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{
          position: [
            OVERVIEW_CAMERA.position.x,
            OVERVIEW_CAMERA.position.y,
            OVERVIEW_CAMERA.position.z,
          ],
          fov: isPortrait ? 56 : isMobile ? 50 : 42,
          near: 0.2,
          far: 280,
        }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: false,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setFallback2D(true);
          });
        }}
      >
        <SceneContents />
      </Canvas>
    </div>
  );
};
