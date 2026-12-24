import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Info,
  Award,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { useWorldStore } from '../store/worldStore';

export const ProjectPanel: React.FC = () => {
  const selectedProjectId = useWorldStore((s) => s.selectedProjectId);
  const setSelectedProjectId = useWorldStore((s) => s.setSelectedProjectId);
  const [shotIdx, setShotIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const project = PROJECTS.find((p) => p.id === selectedProjectId) ?? null;

  useEffect(() => {
    setShotIdx(0);
  }, [selectedProjectId]);

  const currentShot = project ? project.screenshots[shotIdx] ?? project.screenshots[0] : null;

  const goPrevShot = () => {
    if (!project) return;
    setShotIdx((i) => (i - 1 + project.screenshots.length) % project.screenshots.length);
  };

  const goNextShot = () => {
    if (!project) return;
    setShotIdx((i) => (i + 1) % project.screenshots.length);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[55] flex items-center justify-center bg-slate-950/68 backdrop-blur-sm p-2.5 sm:p-6"
          onClick={() => setSelectedProjectId(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} project details`}
        >
          <motion.article
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[92dvh] sm:max-h-[90vh] flex flex-col rounded-2xl glass-panel-strong overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 sm:gap-4 px-4 sm:px-7 py-3.5 sm:py-4 border-b border-[var(--border-glass)] shrink-0">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-code text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    {project.category}
                  </span>
                  {project.badge && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/12 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
                      <Award className="h-3 w-3" />
                      {project.badge}
                    </span>
                  )}
                </div>
                <h2 className="font-display mt-1 text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                  {project.name}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  {project.tagline}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProjectId(null)}
                className="rounded-xl p-2 text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
                aria-label="Close project details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="panel-scroll overflow-y-auto px-4 sm:px-7 py-4 sm:py-5 space-y-5 sm:space-y-6 flex-1 min-h-0">
              {/* Screenshot viewer / clear placeholder (with mobile swipe support) */}
              {currentShot && (
                <div
                  className="relative rounded-xl border border-[var(--border-glass)] bg-[var(--surface-subtle)] overflow-hidden"
                  onTouchStart={(e) => {
                    touchStartX.current = e.touches[0]?.clientX ?? null;
                  }}
                  onTouchEnd={(e) => {
                    if (touchStartX.current === null || project.screenshots.length <= 1) return;
                    const deltaX = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
                    if (deltaX > 48) goPrevShot();
                    else if (deltaX < -48) goNextShot();
                    touchStartX.current = null;
                  }}
                >
                  {currentShot.url ? (
                    <div className="w-full h-52 sm:h-[360px] flex items-center justify-center bg-stone-900/15 p-2 sm:p-2.5">
                      <img
                        src={currentShot.url}
                        alt={`${project.name} — ${currentShot.label}`}
                        className="max-w-full max-h-full object-contain rounded-lg"
                      />
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-44 sm:h-52 px-6 text-center">
                      <ImageIcon className="h-8 w-8 text-[var(--text-muted)] mb-2.5" />
                      <p className="font-display text-sm font-medium text-[var(--text-primary)]">
                        {currentShot.label} — Screenshot Placeholder
                      </p>
                      <p className="mt-1 font-mono-code text-[11px] text-[var(--text-muted)] max-w-md">
                        {currentShot.caption}
                      </p>
                    </div>
                  )}

                  {project.screenshots.length > 1 && (
                    <div className="flex items-center justify-between gap-2 px-3 py-2 border-t border-[var(--border-glass)] bg-slate-950/25">
                      <span className="text-[11px] text-[var(--text-muted)] truncate">
                        {shotIdx + 1} / {project.screenshots.length} · {currentShot.label}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={goPrevShot}
                          className="rounded-lg p-2 sm:p-1.5 text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] cursor-pointer"
                          aria-label="Previous screenshot"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={goNextShot}
                          className="rounded-lg p-2 sm:p-1.5 text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] cursor-pointer"
                          aria-label="Next screenshot"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Honest scope note if applicable (e.g. Academic AI Platform) */}
              {project.architectureNote && (
                <div className="flex items-start gap-2.5 rounded-xl border border-sky-400/30 bg-sky-500/10 p-3.5 text-xs text-sky-200">
                  <Info className="h-4 w-4 shrink-0 mt-0.5 text-sky-400" />
                  <p className="leading-relaxed text-[var(--text-secondary)]">
                    {project.architectureNote}
                  </p>
                </div>
              )}

              {/* Overview */}
              <section>
                <h3 className="font-display text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] mb-2">
                  Overview
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.description}
                </p>
              </section>

              {/* Tech Stack */}
              <section>
                <h3 className="font-display text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] mb-2.5">
                  Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border-glass)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono-code text-[11px] text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              {/* Features & Contribution */}
              <div className="grid sm:grid-cols-2 gap-5">
                <section>
                  <h3 className="font-display text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] mb-2.5">
                    Key Features
                  </h3>
                  <ul className="space-y-2">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed"
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0 mt-0.5"
                          style={{ color: project.accentColor }}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className="font-display text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] mb-2.5">
                    My Contribution
                  </h3>
                  <ul className="space-y-2">
                    {project.contribution.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: project.accentColor }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Repository & Demo links (honestly labeled placeholders when unprovided) */}
              <section className="pt-3 border-t border-[var(--border-glass)] flex flex-wrap items-center gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-glass)] bg-[var(--surface-subtle)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--surface-hover)] transition"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub Repository
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-[var(--border-glass)] px-3.5 py-2 text-xs text-[var(--text-muted)]">
                    <Github className="h-3.5 w-3.5" />
                    GitHub link placeholder (to be added)
                  </span>
                )}

                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-accent)] bg-amber-600/15 px-4 py-2 text-xs font-medium text-[var(--accent-cyan)] hover:bg-amber-600/25 transition"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-[var(--border-glass)] px-3.5 py-2 text-xs text-[var(--text-muted)]">
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live demo link (when available)
                  </span>
                )}
              </section>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
