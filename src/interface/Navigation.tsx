import React from 'react';
import {
  Compass,
  FolderGit2,
  Cpu,
  GraduationCap,
  Trophy,
  Send,
} from 'lucide-react';
import { LOCATIONS } from '../data/locations';
import type { LocationId } from '../data/types';
import { useWorldStore } from '../store/worldStore';

const ICONS: Record<LocationId, React.ComponentType<{ className?: string }>> = {
  hub: Compass,
  lab: FolderGit2,
  core: Cpu,
  archive: GraduationCap,
  tower: Trophy,
  portal: Send,
};

export const Navigation: React.FC = () => {
  const activeLocation = useWorldStore((s) => s.activeLocation);
  const visitedLocations = useWorldStore((s) => s.visitedLocations);
  const focusLocation = useWorldStore((s) => s.focusLocation);
  const setHoveredLocation = useWorldStore((s) => s.setHoveredLocation);

  return (
    <nav
      aria-label="World destinations"
      className="pointer-events-auto flex items-center justify-between md:justify-center gap-0.5 sm:gap-1 rounded-2xl glass-pill p-1 sm:p-1.5 overflow-x-auto no-scrollbar max-w-full w-full md:w-auto"
    >
      {LOCATIONS.map((loc) => {
        const Icon = ICONS[loc.id];
        const isActive = activeLocation === loc.id;
        const isVisited = visitedLocations.includes(loc.id);

        return (
          <button
            key={loc.id}
            type="button"
            onClick={() => focusLocation(loc.id)}
            onMouseEnter={() => setHoveredLocation(loc.id)}
            onMouseLeave={() => setHoveredLocation(null)}
            aria-label={loc.name}
            title={loc.name}
            aria-current={isActive ? 'page' : undefined}
            className={`relative flex flex-1 md:flex-none items-center justify-center gap-1.5 rounded-xl min-h-[42px] min-w-[40px] px-2 sm:px-3 py-2 text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
              isActive
                ? 'bg-amber-600/18 text-[var(--accent-cyan)] border border-[var(--border-accent)]'
                : 'border border-transparent text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Icon className="h-4 w-4 sm:h-3.5 sm:w-3.5 shrink-0" />
            <span className="hidden md:inline">{loc.shortName}</span>
            {isVisited && !isActive && (
              <span
                className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400"
                title="Visited"
              />
            )}
          </button>
        );
      })}
    </nav>
  );
};
