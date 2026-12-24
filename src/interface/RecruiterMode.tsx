import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ArrowRight,
  FileText,
  Award,
  GraduationCap,
  Mail,
  Linkedin,
  Github,
  User,
  Image as ImageIcon,
  Globe,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { ParticleBackground } from '../components/ParticleBackground';
import { PROFILE, EDUCATION, CONTACT_LINKS } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES } from '../data/skills';
import { ACHIEVEMENTS } from '../data/achievements';
import { useWorldStore } from '../store/worldStore';

export const RecruiterMode: React.FC = () => {
  const recruiterMode = useWorldStore((s) => s.recruiterMode);
  const setRecruiterMode = useWorldStore((s) => s.setRecruiterMode);
  const setSelectedProjectId = useWorldStore((s) => s.setSelectedProjectId);
  const openLightbox = useWorldStore((s) => s.openLightbox);

  const [filterSkillId, setFilterSkillId] = useState<string | null>(null);

  const visibleProjects = useMemo(() => {
    if (!filterSkillId) return PROJECTS;
    return PROJECTS.filter((p) => p.skillIds.includes(filterSkillId));
  }, [filterSkillId]);

  const sections = [
    { id: 'rec-intro', label: 'Intro' },
    { id: 'rec-edu', label: 'Education' },
    { id: 'rec-skills', label: 'Skills' },
    { id: 'rec-projects', label: 'Projects' },
    { id: 'rec-awards', label: 'Achievements' },
    { id: 'rec-contact', label: 'Contact' },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {recruiterMode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-[50] flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Recruiter Mode fast overview"
        >
          {/* Interactive Particle Constellation Background */}
          <ParticleBackground />

          {/* Sticky Top Bar (solid translucent surface avoids costly re-blur over live canvas) */}
          <header
            className="relative z-10 flex items-center justify-between gap-2 sm:gap-4 border-b border-[var(--border-glass)] bg-[var(--surface-glass-strong)] px-3.5 sm:px-8 py-3 sm:py-3.5 shrink-0"
            style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}
          >
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <BrandLogo size={26} />
              <span className="hidden md:inline-flex items-center rounded-full border border-[var(--border-accent)] bg-amber-600/12 px-2.5 py-0.5 font-mono-code text-[10px] uppercase tracking-[0.14em] text-[var(--accent-cyan)] whitespace-nowrap">
                Recruiter Mode · ~2 min overview
              </span>
            </div>

            <nav className="hidden lg:flex items-center gap-1" aria-label="Recruiter sections">
              {sections.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollTo(sec.id)}
                  className="rounded-lg px-2.5 py-1.5 text-xs text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  {sec.label}
                </button>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => setRecruiterMode(false)}
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl border border-[var(--border-glass)] bg-[var(--surface-subtle)] px-2.5 sm:px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-accent)] cursor-pointer shrink-0"
              aria-label="Return to 3D World"
            >
              <Globe className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
              <span className="hidden sm:inline">Return to 3D World</span>
              <span className="sm:hidden text-[11px]">3D</span>
              <X className="h-3.5 w-3.5 sm:hidden opacity-70" />
            </button>
          </header>

          {/* Mobile & Tablet Horizontal Section Jump Bar */}
          <nav
            aria-label="Jump to section"
            className="relative z-10 flex lg:hidden items-center gap-1.5 overflow-x-auto no-scrollbar border-b border-[var(--border-glass)] bg-[var(--surface-glass-strong)]/90 px-3 sm:px-8 py-2 shrink-0"
          >
            {sections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollTo(sec.id)}
                className="rounded-full border border-[var(--border-glass)] bg-[var(--surface-subtle)] px-3 py-1.5 text-[11px] font-medium whitespace-nowrap text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
              >
                {sec.label}
              </button>
            ))}
          </nav>

          {/* Scrollable Body */}
          <div
            className="relative z-10 panel-scroll flex-1 overflow-y-auto overscroll-contain"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            <div
              className="mx-auto max-w-5xl px-3.5 sm:px-8 py-6 sm:py-12 space-y-8 sm:space-y-12"
              style={{ paddingBottom: 'max(2rem, env(safe-area-inset-bottom))' }}
            >
              {/* 1. Introduction */}
              <section id="rec-intro" className="scroll-mt-4 rounded-2xl recruiter-card p-5 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                  {PROFILE.avatarImageUrl ? (
                    <img
                      src={PROFILE.avatarImageUrl}
                      alt={PROFILE.fullName}
                      className="h-24 w-24 rounded-2xl object-cover border border-[var(--border-accent)] shrink-0"
                    />
                  ) : (
                    <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-accent)] bg-amber-600/8">
                      <User className="h-8 w-8 text-[var(--accent-cyan)]" />
                      <span className="font-mono-code mt-1 text-[9px] uppercase text-[var(--text-muted)]">
                        Photo slot
                      </span>
                    </div>
                  )}

                  <div className="flex-1">
                    <p className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                      {PROFILE.currentStage} · Graduating {PROFILE.graduationYear}
                    </p>
                    <h1 className="font-display mt-1 text-2xl sm:text-4xl font-semibold text-[var(--text-primary)]">
                      {PROFILE.fullName}
                    </h1>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-2xl">
                      {PROFILE.positioningStatement}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {PROFILE.roles.map((r) => (
                        <span
                          key={r}
                          className="rounded-lg border border-[var(--border-glass)] bg-[var(--surface-subtle)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Quick Snapshot Strip */}
                <div className="mt-6 pt-6 border-t border-[var(--border-glass)] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  <div>
                    <div className="text-[var(--text-muted)]">Degree</div>
                    <div className="font-display mt-0.5 font-semibold text-[var(--text-primary)]">
                      B.E. Computer Eng.
                    </div>
                  </div>
                  <div>
                    <div className="text-[var(--text-muted)]">Aggregate CGPA</div>
                    <div className="font-display mt-0.5 font-semibold text-[var(--accent-cyan)]">
                      9.06 (6 Semesters)
                    </div>
                  </div>
                  <div>
                    <div className="text-[var(--text-muted)]">Projects Built</div>
                    <div className="font-display mt-0.5 font-semibold text-[var(--text-primary)]">
                      6 Featured Builds
                    </div>
                  </div>
                  <div>
                    <div className="text-[var(--text-muted)]">Highlight</div>
                    <div className="font-display mt-0.5 font-semibold text-emerald-400">
                      SIH 2025 Winner
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {PROFILE.resumeUrl ? (
                    <a
                      href={PROFILE.resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-accent)] bg-amber-600/18 px-4 py-2 text-xs font-semibold text-[var(--accent-cyan)] hover:bg-amber-600/26 transition"
                    >
                      <FileText className="h-4 w-4" />
                      Download Resume PDF
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-[var(--border-glass)] px-3.5 py-2 text-xs text-[var(--text-muted)]">
                      <FileText className="h-4 w-4" />
                      Resume PDF placeholder (add to public/resume/)
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => scrollTo('rec-contact')}
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-glass)] bg-[var(--surface-subtle)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--surface-hover)] cursor-pointer"
                  >
                    Contact Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </section>

              {/* 2. Education */}
              <section id="rec-edu" className="scroll-mt-4 space-y-4">
                <h2 className="font-display text-lg font-semibold flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-[var(--accent-cyan)]" />
                  Education
                </h2>
                <div className="grid sm:grid-cols-3 gap-4">
                  {EDUCATION.map((edu) => (
                    <div key={edu.id} className="rounded-2xl recruiter-card p-5 flex flex-col justify-between">
                      <div>
                        <span className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          {edu.period}
                        </span>
                        <h3 className="font-display mt-1 text-base font-semibold text-[var(--text-primary)]">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-xs text-[var(--text-secondary)]">
                          {edu.institution}
                          {edu.location ? `, ${edu.location}` : ''}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-[var(--border-glass)] flex items-baseline justify-between">
                        <span className="text-[11px] text-[var(--text-muted)]">{edu.scoreLabel}</span>
                        <span className="font-display text-lg font-semibold text-[var(--accent-cyan)]">
                          {edu.scoreValue}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 3. Skills (click any skill to filter projects) */}
              <section id="rec-skills" className="scroll-mt-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-semibold">Technical Skills</h2>
                  <span className="text-xs text-[var(--text-muted)]">
                    Click a skill to filter matching projects below
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {SKILL_CATEGORIES.map((cat) => (
                    <div key={cat.id} className="rounded-2xl recruiter-card p-4">
                      <h3 className="font-display text-xs font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)] mb-2.5 flex items-center gap-2">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: cat.color }}
                        />
                        {cat.name}
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.skills.map((skill) => {
                          const isSelected = filterSkillId === skill.id;
                          return (
                            <button
                              key={skill.id}
                              type="button"
                              onClick={() => {
                                setFilterSkillId(isSelected ? null : skill.id);
                                scrollTo('rec-projects');
                              }}
                              className={`rounded-lg border px-2.5 py-1 text-[11px] transition cursor-pointer ${
                                isSelected
                                  ? 'border-[var(--border-accent)] bg-amber-600/20 text-[var(--accent-cyan)] font-medium'
                                  : 'border-[var(--border-glass)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:border-amber-600/40'
                              }`}
                            >
                              {skill.name}
                              {skill.note ? ` (${skill.note})` : ''}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4. Projects */}
              <section id="rec-projects" className="scroll-mt-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-semibold">
                    Projects ({visibleProjects.length} of {PROJECTS.length})
                  </h2>
                  {filterSkillId && (
                    <button
                      type="button"
                      onClick={() => setFilterSkillId(null)}
                      className="text-xs text-[var(--accent-cyan)] hover:underline cursor-pointer"
                    >
                      Clear filter
                    </button>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {visibleProjects.map((proj) => (
                    <article
                      key={proj.id}
                      className="rounded-2xl recruiter-card p-5 flex flex-col justify-between gap-4 hover:border-[var(--border-accent)] transition"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                            {proj.category}
                          </span>
                          {proj.badge && (
                            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-medium text-emerald-400">
                              {proj.badge}
                            </span>
                          )}
                        </div>
                        <h3 className="font-display mt-1 text-lg font-semibold text-[var(--text-primary)]">
                          {proj.name}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {proj.description}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {proj.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-[var(--border-glass)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--text-secondary)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-[var(--border-glass)]">
                        <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                          {proj.githubUrl ? 'Repo linked' : 'Links placeholder'}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedProjectId(proj.id)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-cyan)] hover:underline cursor-pointer"
                        >
                          View details
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
                {visibleProjects.length === 0 && (
                  <p className="text-xs text-[var(--text-muted)]">
                    No projects explicitly tag that skill yet. Clear the filter to view all six projects.
                  </p>
                )}
              </section>

              {/* 5. Achievements */}
              <section id="rec-awards" className="scroll-mt-4 space-y-4">
                <h2 className="font-display text-lg font-semibold flex items-center gap-2">
                  <Award className="h-5 w-5 text-[var(--accent-violet)]" />
                  Achievements
                </h2>
                <div className="grid sm:grid-cols-3 gap-4">
                  {ACHIEVEMENTS.map((ach, i) => (
                    <div key={ach.id} className="rounded-2xl recruiter-card p-5 flex flex-col justify-between gap-3">
                      <div>
                        <span
                          className={`font-mono-code text-[10px] uppercase tracking-wider ${
                            i === 0 ? 'text-emerald-400' : 'text-[var(--accent-violet)]'
                          }`}
                        >
                          {ach.date}
                        </span>
                        <h3 className="font-display mt-1 text-base font-semibold text-[var(--text-primary)]">
                          {ach.title}
                        </h3>
                        <p className="text-xs font-medium text-[var(--text-secondary)]">
                          {ach.subtitle}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                          {ach.summary}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          openLightbox({
                            title: ach.title,
                            subtitle: `${ach.subtitle} · ${ach.date}`,
                            imageUrl: ach.certificateUrl ?? ach.photoUrl,
                            placeholderNote: ach.placeholderNote,
                          })
                        }
                        className="inline-flex items-center gap-1.5 self-start rounded-lg border border-[var(--border-glass)] bg-[var(--surface-subtle)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-primary)] hover:border-[var(--border-accent)] cursor-pointer"
                      >
                        <ImageIcon className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                        Certificate Viewer
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {/* 6. Contact */}
              <section id="rec-contact" className="scroll-mt-4 rounded-2xl recruiter-card p-5 sm:p-8 space-y-4">
                <h2 className="font-display text-lg font-semibold">Contact</h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  {PROFILE.contactMessage}
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {CONTACT_LINKS.map((item) => {
                    const Icon =
                      item.id === 'email'
                        ? Mail
                        : item.id === 'linkedin'
                        ? Linkedin
                        : item.id === 'github'
                        ? Github
                        : FileText;
                    return item.href ? (
                      <a
                        key={item.id}
                        href={item.href}
                        target={item.id === 'email' ? undefined : '_blank'}
                        rel="noreferrer"
                        className="flex items-center gap-2.5 rounded-xl border border-[var(--border-glass)] bg-[var(--surface-subtle)] p-3.5 text-xs hover:border-[var(--border-accent)]"
                      >
                        <Icon className="h-4 w-4 text-[var(--accent-cyan)]" />
                        <span className="font-medium text-[var(--text-primary)]">{item.label}</span>
                      </a>
                    ) : (
                      <div
                        key={item.id}
                        className="flex items-center justify-between rounded-xl border border-dashed border-[var(--border-glass)] p-3.5 text-xs"
                        title={item.placeholderHint}
                      >
                        <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                          <Icon className="h-4 w-4 text-[var(--text-muted)]" />
                          {item.label}
                        </span>
                        <span className="font-mono-code text-[9px] text-[var(--text-muted)]">
                          TBD
                        </span>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Footer */}
              <footer className="pb-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)] border-t border-[var(--border-glass)] pt-6">
                <BrandLogo size={24} />
                <span>
                  © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.brandName}
                </span>
              </footer>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
