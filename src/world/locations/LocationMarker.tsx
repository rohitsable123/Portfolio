import React from 'react';
import { Html } from '@react-three/drei';
import type { LocationDef } from '../../data/types';
import { useWorldStore } from '../../store/worldStore';
import { useViewport } from '../../hooks/useMediaHooks';

interface LocationMarkerProps {
  location: LocationDef;
}

/**
 * Refined heritage nameplate hovering gently above each architectural monument.
 * Warm ivory/bronze palette — zero neon cyan glow.
 */
export const LocationMarker: React.FC<LocationMarkerProps> = ({ location }) => {
  const activeLocation = useWorldStore((s) => s.activeLocation);
  const hoveredLocation = useWorldStore((s) => s.hoveredLocation);
  const visitedLocations = useWorldStore((s) => s.visitedLocations);
  const focusLocation = useWorldStore((s) => s.focusLocation);
  const setHoveredLocation = useWorldStore((s) => s.setHoveredLocation);
  const recruiterMode = useWorldStore((s) => s.recruiterMode);
  const theme = useWorldStore((s) => s.theme);
  const panelExpanded = useWorldStore((s) => s.panelExpanded);
  const { width, isPortrait, isSmallScreen } = useViewport();

  const isActive = activeLocation === location.id;
  const isHovered = hoveredLocation === location.id;
  const isVisited = visitedLocations.includes(location.id);
  const isDay = theme === 'day';

  const hideOnExpandedMobile = width < 768 && panelExpanded;
  const showLabel = !recruiterMode && !hideOnExpandedMobile && (!activeLocation || isActive);
  if (!showLabel) return null;

  return (
    <Html
      position={[
        location.markerOffset.x,
        location.markerOffset.y,
        location.markerOffset.z,
      ]}
      center
      distanceFactor={isPortrait ? 48 : isSmallScreen ? 38 : 34}
      zIndexRange={[10, 0]}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          focusLocation(location.id);
        }}
        onMouseEnter={() => setHoveredLocation(location.id)}
        onMouseLeave={() => setHoveredLocation(null)}
        aria-label={`Explore ${location.name}: ${location.subtitle}`}
        className={`group flex items-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-full border px-2 sm:px-3 py-0.5 sm:py-1 text-[9.5px] sm:text-[11px] font-medium tracking-wide transition-all duration-200 cursor-pointer ${
          isActive || isHovered
            ? isDay
              ? 'border-amber-700/70 bg-[#fbf5e9]/95 text-[#2c1e12] shadow-lg scale-105'
              : 'border-amber-400/70 bg-[#1f160f]/92 text-[#f6ead7] shadow-lg scale-105'
            : isDay
            ? 'border-amber-900/22 bg-[#fbf5e9]/86 text-[#3b2919] shadow-sm hover:border-amber-700/60'
            : 'border-amber-200/25 bg-[#1a130d]/78 text-[#ebd9bf] hover:border-amber-400/60'
        }`}
        style={{ backdropFilter: 'blur(8px)' }}
      >
        <span
          className="h-1.5 w-1.5 rounded-full shrink-0"
          style={{
            backgroundColor: isVisited ? '#15803d' : location.accentHex,
          }}
        />
        <span className="font-display tracking-[0.04em] font-semibold">
          {location.name}
        </span>
      </button>
    </Html>
  );
};
