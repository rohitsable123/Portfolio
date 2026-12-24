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
      className="pointer-events-auto flex items-center gap-1 rounded-2xl glass-pill p-1.5 overflow-x-auto max-w-[calc(100vw-2rem)]"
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
            aria-current={isActive ? 'page' : undefined}
            className={`relative flex items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-2 text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
              isActive
                ? 'bg-amber-600/18 text-[var(--accent-cyan)] border border-[var(--border-accent)]'
                : 'border border-transparent text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">{loc.shortName}</span>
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
