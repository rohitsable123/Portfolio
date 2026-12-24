import React from 'react';
import {
  Compass,
  FolderGit2,
  Cpu,
  GraduationCap,
  Trophy,
  Send,
  ArrowRight,
  Monitor,
} from 'lucide-react';
import { LOCATIONS } from '../data/locations';
import { PROFILE } from '../data/profile';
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

/**
 * Polished 2D fallback architectural map shown when WebGL is unavailable
 * or when the visitor toggles Lightweight 2D View.
 */
export const Fallback2D: React.FC = () => {
  const focusLocation = useWorldStore((s) => s.focusLocation);
  const activeLocation = useWorldStore((s) => s.activeLocation);
  const setFallback2D = useWorldStore((s) => s.setFallback2D);

  return (
    <div
      className="panel-scroll absolute inset-0 flex flex-col items-center bg-[var(--bg-canvas)] arch-grid px-3.5 sm:px-6 overflow-y-auto"
      style={{
        paddingTop: 'max(5.5rem, calc(env(safe-area-inset-top) + 4.5rem))',
        paddingBottom: 'max(7rem, calc(env(safe-area-inset-bottom) + 6rem))',
      }}
    >
      <div className="w-full max-w-4xl my-auto">
        <div className="text-center mb-6 sm:mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-amber-600/10 px-3 py-1 font-mono-code text-[10px] uppercase tracking-[0.14em] text-[var(--accent-cyan)]">
            <Monitor className="h-3 w-3" />
            Lightweight 2D Atlas
          </span>
          <h1 className="font-display mt-3 text-2xl sm:text-4xl font-semibold text-[var(--text-primary)]">
            {PROFILE.brandName}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)] max-w-xl mx-auto">
            {PROFILE.tagline} Select any destination below to inspect Rohit D. Sable’s full portfolio without requiring WebGL.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {LOCATIONS.map((loc) => {
            const Icon = ICONS[loc.id];
            const isActive = activeLocation === loc.id;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => focusLocation(loc.id)}
                className={`text-left rounded-2xl glass-panel p-5 transition-all hover:border-[var(--border-accent)] cursor-pointer ${
                  isActive ? 'border-[var(--border-accent)]' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-glass)] bg-[var(--surface-subtle)]"
                    style={{ color: loc.accentHex }}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                    0{loc.order}
                  </span>
                </div>
                <h2 className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {loc.name}
                </h2>
                <p className="mt-0.5 text-[11px] text-[var(--accent-cyan)]">
                  {loc.subtitle}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {loc.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--text-primary)]">
                  Open section
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setFallback2D(false)}
            className="rounded-xl border border-[var(--border-glass)] bg-[var(--surface-subtle)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            Attempt 3D World View
          </button>
        </div>
      </div>
    </div>
  );
};
