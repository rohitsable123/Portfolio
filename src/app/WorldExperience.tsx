import React, { useEffect } from 'react';
import { useWorldStore } from '../store/worldStore';
import { detectWebGLSupport, useIsMobile } from '../hooks/useMediaHooks';
import { useAmbientAudio } from '../hooks/useAmbientAudio';
import { WebGLErrorBoundary } from '../components/WebGLErrorBoundary';
import { World } from '../world/World';
import { Fallback2D } from '../interface/Fallback2D';
import { HUD } from '../interface/HUD';
import { LocationPanel } from '../interface/LocationPanel';
import { ProjectPanel } from '../interface/ProjectPanel';
import { RecruiterMode } from '../interface/RecruiterMode';
import { Settings } from '../interface/Settings';
import { DeveloperTerminal } from '../interface/DeveloperTerminal';
import { Lightbox } from '../interface/Lightbox';
import { SecretModal } from '../interface/SecretModal';
import { LoadingScreen } from '../interface/LoadingScreen';

export const WorldExperience: React.FC = () => {
  const fallback2D = useWorldStore((s) => s.fallback2D);
  const setFallback2D = useWorldStore((s) => s.setFallback2D);
  const setHighQuality = useWorldStore((s) => s.setHighQuality);
  const isMobile = useIsMobile();

  // Initialize optional ambient Web Audio engine (disabled by default)
  useAmbientAudio();

  // Gracefully detect WebGL capability & optimize defaults on mobile
  useEffect(() => {
    if (!detectWebGLSupport()) {
      setFallback2D(true);
    }
    if (isMobile) {
      setHighQuality(false);
    }
  }, [isMobile, setFallback2D, setHighQuality]);

  return (
    <main className="relative w-full h-full overflow-hidden bg-[var(--bg-canvas)]">
      {/* 3D World OR Graceful 2D Fallback */}
      {fallback2D ? (
        <Fallback2D />
      ) : (
        <WebGLErrorBoundary>
          <World />
        </WebGLErrorBoundary>
      )}

      {/* 2D Glass Interface Layers */}
      <HUD />
      <LocationPanel />
      <Settings />
      <DeveloperTerminal />
      <RecruiterMode />
      <ProjectPanel />
      <Lightbox />
      <SecretModal />
      <LoadingScreen />
    </main>
  );
};
