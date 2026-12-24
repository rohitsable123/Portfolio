import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Volume2,
  VolumeX,
  Settings as SettingsIcon,
  Sun,
  Moon,
  Briefcase,
  RotateCcw,
  HelpCircle,
  Terminal,
  Pause,
  Play,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { LOCATION_MAP, LOCATIONS } from '../data/locations';
import { PROFILE } from '../data/profile';
import { useWorldStore } from '../store/worldStore';
import { Navigation } from './Navigation';

export const HUD: React.FC = () => {
  const activeLocation = useWorldStore((s) => s.activeLocation);
  const visitedLocations = useWorldStore((s) => s.visitedLocations);
  const theme = useWorldStore((s) => s.theme);
  const toggleTheme = useWorldStore((s) => s.toggleTheme);
  const soundEnabled = useWorldStore((s) => s.soundEnabled);
  const toggleSound = useWorldStore((s) => s.toggleSound);
  const settingsOpen = useWorldStore((s) => s.settingsOpen);
  const setSettingsOpen = useWorldStore((s) => s.setSettingsOpen);
  const recruiterMode = useWorldStore((s) => s.recruiterMode);
  const setRecruiterMode = useWorldStore((s) => s.setRecruiterMode);
  const resetCamera = useWorldStore((s) => s.resetCamera);
  const helpOpen = useWorldStore((s) => s.helpOpen);
  const setHelpOpen = useWorldStore((s) => s.setHelpOpen);
  const terminalOpen = useWorldStore((s) => s.terminalOpen);
  const setTerminalOpen = useWorldStore((s) => s.setTerminalOpen);

  const tourActive = useWorldStore((s) => s.tourActive);
  const tourPaused = useWorldStore((s) => s.tourPaused);
  const tourStep = useWorldStore((s) => s.tourStep);
  const toggleTourPause = useWorldStore((s) => s.toggleTourPause);
  const nextTourStep = useWorldStore((s) => s.nextTourStep);
  const prevTourStep = useWorldStore((s) => s.prevTourStep);
  const stopTour = useWorldStore((s) => s.stopTour);

  const currentLoc = activeLocation ? LOCATION_MAP[activeLocation] : null;
  const progressCount = visitedLocations.length;

  // Guided Tour auto-advance timer
  useEffect(() => {
    if (!tourActive || tourPaused) return;
    const id = window.setTimeout(() => {
      useWorldStore.getState().nextTourStep();
    }, 6800);
    return () => window.clearTimeout(id);
  }, [tourActive, tourPaused, tourStep]);

  if (recruiterMode) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-3 sm:p-4">
      {/* TOP BAR */}
      <div className="flex items-start justify-between gap-3">
        {/* Top-Left: Brand + Exploration Progress */}
        <div className="pointer-events-auto flex flex-col gap-2">
          <button
            type="button"
            onClick={resetCamera}
            className="rounded-2xl glass-pill px-3.5 py-2 text-left hover:border-[var(--border-accent)] transition cursor-pointer"
            aria-label="ROHIT.WORLD — return to overview"
          >
            <BrandLogo size={28} />
          </button>

          {/* Subtle session exploration progress */}
          <div
            className="hidden sm:flex items-center gap-2 rounded-full glass-pill px-3 py-1 text-[10px] font-mono-code text-[var(--text-muted)] self-start"
            title="Locations visited this session"
          >
            <span>Explored</span>
            <span className="flex items-center gap-1">
              {LOCATIONS.map((l) => (
                <span
                  key={l.id}
                  className={`h-1.5 w-1.5 rounded-full transition-colors ${
                    visitedLocations.includes(l.id)
                      ? 'bg-[var(--accent-cyan)]'
                      : 'bg-slate-500/40'
                  }`}
                />
              ))}
            </span>
            <span className="text-[var(--text-primary)]">
              {progressCount}/{LOCATIONS.length}
            </span>
          </div>
        </div>

        {/* Top-Right: Controls */}
        <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleSound}
            className="rounded-xl glass-pill p-2.5 text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)] transition cursor-pointer"
            aria-label={soundEnabled ? 'Mute ambient audio' : 'Enable ambient audio'}
            title={soundEnabled ? 'Mute audio' : 'Ambient audio (off by default)'}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-[var(--accent-cyan)]" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-xl glass-pill p-2.5 text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)] transition cursor-pointer"
            aria-label={theme === 'night' ? 'Switch to daylight mode' : 'Switch to twilight night mode'}
            title={theme === 'night' ? 'Switch to Daylight sky' : 'Switch to Twilight night mode'}
          >
            {theme === 'night' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setSettingsOpen(!settingsOpen)}
            className={`rounded-xl glass-pill p-2.5 transition cursor-pointer ${
              settingsOpen
                ? 'border-[var(--border-accent)] text-[var(--accent-cyan)]'
                : 'text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]'
            }`}
            aria-label="Open settings"
            title="Settings"
          >
            <SettingsIcon className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setRecruiterMode(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-accent)] bg-[var(--surface-glass-strong)] px-3 sm:px-3.5 py-2.5 text-xs font-semibold text-[var(--accent-cyan)] hover:border-[var(--accent-cyan)] transition cursor-pointer shadow-sm"
            aria-label="Open Recruiter Mode"
          >
            <Briefcase className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">Recruiter Mode</span>
          </button>
        </div>
      </div>

      {/* Subtle Intro Welcome Pill (shown cleanly only on initial overview) */}
      <AnimatePresence>
        {!activeLocation && !tourActive && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="pointer-events-none hidden md:flex flex-col items-start max-w-xs ml-1 mt-auto mb-3 rounded-2xl glass-pill px-3.5 py-2.5"
          >
            <span className="font-mono-code text-[10px] uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
              {PROFILE.fullName} · Class of {PROFILE.graduationYear}
            </span>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
              {PROFILE.tagline} Click any monument or destination below to explore.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BOTTOM BAR */}
      <div className="flex items-end justify-between gap-2 sm:gap-4">
        {/* Bottom-Left: Current Location or Guided Tour Card */}
        <div className="pointer-events-auto hidden md:block min-w-[220px] max-w-[300px]">
          <AnimatePresence mode="wait">
            {tourActive ? (
              <motion.div
                key={`tour-${tourStep}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="rounded-2xl glass-panel-strong p-3.5 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-[10px] uppercase tracking-[0.14em] text-[var(--accent-cyan)]">
                    Guided Tour · {tourStep + 1}/{LOCATIONS.length}
                  </span>
                  <button
                    type="button"
                    onClick={stopTour}
                    className="rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                    aria-label="Exit guided tour"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                  {LOCATIONS[tourStep].tourNote}
                </p>
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={prevTourStep}
                      disabled={tourStep === 0}
                      className="rounded-lg border border-[var(--border-glass)] p-1 text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] disabled:opacity-35 cursor-pointer"
                      aria-label="Previous tour stop"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={toggleTourPause}
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-glass)] px-2 py-1 text-[10px] text-[var(--text-primary)] hover:bg-[var(--surface-hover)] cursor-pointer"
                      aria-label={tourPaused ? 'Resume tour' : 'Pause tour'}
                    >
                      {tourPaused ? (
                        <>
                          <Play className="h-3 w-3" /> Resume
                        </>
                      ) : (
                        <>
                          <Pause className="h-3 w-3" /> Pause
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={nextTourStep}
                      className="rounded-lg border border-[var(--border-glass)] p-1 text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] cursor-pointer"
                      aria-label="Next tour stop"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={stopTour}
                    className="text-[10px] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    Exit
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={currentLoc?.id ?? 'overview'}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                className="rounded-2xl glass-pill px-4 py-2.5"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{
                      backgroundColor: currentLoc?.accentHex ?? '#22d3ee',
                    }}
                  />
                  <span className="font-display text-xs font-semibold text-[var(--text-primary)]">
                    {currentLoc ? currentLoc.name : 'World Overview'}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)] line-clamp-2">
                  {currentLoc
                    ? currentLoc.subtitle
                    : 'Ancient Valley · 6 architectural destinations'}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom-Center: Destination Navigation */}
        <div className="flex-1 flex justify-center min-w-0">
          <Navigation />
        </div>

        {/* Bottom-Right: Camera Reset, Terminal, Help */}
        <div className="pointer-events-auto relative flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTerminalOpen(!terminalOpen)}
            className={`rounded-xl glass-pill p-2.5 transition cursor-pointer ${
              terminalOpen
                ? 'border-[var(--border-accent)] text-[var(--accent-cyan)]'
                : 'text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]'
            }`}
            aria-label="Toggle developer terminal"
            title="Developer Terminal (` key)"
          >
            <Terminal className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={resetCamera}
            className="rounded-xl glass-pill p-2.5 text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)] transition cursor-pointer"
            aria-label="Reset camera to overview"
            title="Reset camera (ESC)"
          >
            <RotateCcw className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setHelpOpen(!helpOpen)}
            className={`rounded-xl glass-pill p-2.5 transition cursor-pointer ${
              helpOpen
                ? 'border-[var(--border-accent)] text-[var(--accent-cyan)]'
                : 'text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]'
            }`}
            aria-label="Show navigation controls"
            title="Controls"
          >
            <HelpCircle className="h-4 w-4" />
          </button>

          {/* Compact controls popover */}
          <AnimatePresence>
            {helpOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                className="absolute bottom-14 right-0 w-60 rounded-2xl glass-panel-strong p-4 text-xs space-y-2"
              >
                <div className="font-display font-semibold text-[var(--text-primary)] pb-1.5 border-b border-[var(--border-glass)]">
                  Navigation Controls
                </div>
                <div className="flex justify-between text-[var(--text-secondary)]">
                  <span>Orbit / Zoom</span>
                  <span className="font-mono-code text-[10px]">Drag / Scroll</span>
                </div>
                <div className="flex justify-between text-[var(--text-secondary)]">
                  <span>Move</span>
                  <span className="font-mono-code text-[10px]">W A S D</span>
                </div>
                <div className="flex justify-between text-[var(--text-secondary)]">
                  <span>Explore Selected</span>
                  <span className="font-mono-code text-[10px]">E / Click</span>
                </div>
                <div className="flex justify-between text-[var(--text-secondary)]">
                  <span>Return Overview</span>
                  <span className="font-mono-code text-[10px]">ESC</span>
                </div>
                <div className="flex justify-between text-[var(--text-secondary)]">
                  <span>Dev Terminal</span>
                  <span className="font-mono-code text-[10px]">` (Backtick)</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
