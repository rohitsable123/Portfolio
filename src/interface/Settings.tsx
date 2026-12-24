import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Keyboard,
  Sparkles,
  Monitor,
  Compass,
} from 'lucide-react';
import { useWorldStore } from '../store/worldStore';

export const Settings: React.FC = () => {
  const settingsOpen = useWorldStore((s) => s.settingsOpen);
  const setSettingsOpen = useWorldStore((s) => s.setSettingsOpen);
  const theme = useWorldStore((s) => s.theme);
  const toggleTheme = useWorldStore((s) => s.toggleTheme);
  const soundEnabled = useWorldStore((s) => s.soundEnabled);
  const toggleSound = useWorldStore((s) => s.toggleSound);
  const soundVolume = useWorldStore((s) => s.soundVolume);
  const setSoundVolume = useWorldStore((s) => s.setSoundVolume);
  const keyboardEnabled = useWorldStore((s) => s.keyboardEnabled);
  const setKeyboardEnabled = useWorldStore((s) => s.setKeyboardEnabled);
  const highQuality = useWorldStore((s) => s.highQuality);
  const setHighQuality = useWorldStore((s) => s.setHighQuality);
  const fallback2D = useWorldStore((s) => s.fallback2D);
  const setFallback2D = useWorldStore((s) => s.setFallback2D);
  const startTour = useWorldStore((s) => s.startTour);

  return (
    <AnimatePresence>
      {settingsOpen && (
        <>
          <div
            className="fixed inset-0 z-[35] bg-transparent"
            onClick={() => setSettingsOpen(false)}
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="panel-scroll fixed top-[calc(5.5rem+env(safe-area-inset-top))] sm:top-[5.75rem] right-2.5 sm:right-4 z-40 w-[min(300px,calc(100vw-1.25rem))] max-h-[calc(100dvh-10.5rem-env(safe-area-inset-top)-env(safe-area-inset-bottom))] overflow-y-auto rounded-2xl glass-panel-strong p-4 text-[var(--text-primary)]"
            role="dialog"
            aria-label="Experience settings"
          >
          <div className="flex items-center justify-between pb-3 border-b border-[var(--border-glass)]">
            <span className="font-display text-sm font-semibold tracking-wide">
              World Settings
            </span>
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] cursor-pointer"
              aria-label="Close settings"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3.5 space-y-3.5 text-xs">
            {/* Theme */}
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                {theme === 'night' ? (
                  <Moon className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                ) : (
                  <Sun className="h-3.5 w-3.5 text-amber-500" />
                )}
                Environment Mode
              </span>
              <button
                type="button"
                onClick={toggleTheme}
                className="rounded-lg border border-[var(--border-glass)] bg-[var(--surface-subtle)] px-2.5 py-1 font-medium hover:bg-[var(--surface-hover)] cursor-pointer"
              >
                {theme === 'night' ? 'Night' : 'Day'}
              </button>
            </div>

            {/* Sound */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                  {soundEnabled ? (
                    <Volume2 className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  )}
                  Ambient Audio
                </span>
                <button
                  type="button"
                  onClick={toggleSound}
                  className={`rounded-lg border px-2.5 py-1 font-medium cursor-pointer ${
                    soundEnabled
                      ? 'border-[var(--border-accent)] bg-amber-600/15 text-[var(--accent-cyan)]'
                      : 'border-[var(--border-glass)] bg-[var(--surface-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  {soundEnabled ? 'On' : 'Off'}
                </button>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={soundVolume}
                onChange={(e) => setSoundVolume(parseFloat(e.target.value))}
                disabled={!soundEnabled}
                aria-label="Ambient audio volume"
                className="w-full accent-amber-600 disabled:opacity-40 cursor-pointer"
              />
            </div>

            {/* Keyboard Movement */}
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                <Keyboard className="h-3.5 w-3.5 text-[var(--accent-violet)]" />
                WASD Movement
              </span>
              <button
                type="button"
                onClick={() => setKeyboardEnabled(!keyboardEnabled)}
                className={`rounded-lg border px-2.5 py-1 font-medium cursor-pointer ${
                  keyboardEnabled
                    ? 'border-[var(--border-accent)] bg-amber-600/15 text-[var(--accent-cyan)]'
                    : 'border-[var(--border-glass)] bg-[var(--surface-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                {keyboardEnabled ? 'Enabled' : 'Off'}
              </button>
            </div>

            {/* Visual Quality */}
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                3D Quality
              </span>
              <button
                type="button"
                onClick={() => setHighQuality(!highQuality)}
                className="rounded-lg border border-[var(--border-glass)] bg-[var(--surface-subtle)] px-2.5 py-1 font-medium hover:bg-[var(--surface-hover)] cursor-pointer"
              >
                {highQuality ? 'High' : 'Balanced'}
              </button>
            </div>

            {/* 2D Fallback toggle */}
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                <Monitor className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                Lightweight 2D View
              </span>
              <button
                type="button"
                onClick={() => setFallback2D(!fallback2D)}
                className={`rounded-lg border px-2.5 py-1 font-medium cursor-pointer ${
                  fallback2D
                    ? 'border-[var(--border-accent)] bg-amber-600/15 text-[var(--accent-cyan)]'
                    : 'border-[var(--border-glass)] bg-[var(--surface-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                {fallback2D ? 'Active' : '3D'}
              </button>
            </div>

            {/* Quick Guided Tour trigger */}
            <button
              type="button"
              onClick={startTour}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-accent)] bg-amber-600/12 px-3 py-2 font-medium text-[var(--accent-cyan)] hover:bg-amber-600/20 transition cursor-pointer"
            >
              <Compass className="h-3.5 w-3.5" />
              Start Guided Tour
            </button>
          </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
