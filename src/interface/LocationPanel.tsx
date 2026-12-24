import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ArrowRight,
  FileText,
  Compass,
  Award,
  Image as ImageIcon,
  Mail,
  Linkedin,
  Github,
  Info,
  Send,
  Layers,
  User,
  ExternalLink,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { LOCATION_MAP, LOCATIONS } from '../data/locations';
import { PROFILE, EDUCATION, CONTACT_LINKS } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES, ALL_SKILLS } from '../data/skills';
import { ACHIEVEMENTS } from '../data/achievements';
import { useWorldStore } from '../store/worldStore';
import { useViewport } from '../hooks/useMediaHooks';

const HubContent: React.FC = () => {
  const focusLocation = useWorldStore((s) => s.focusLocation);
  const startTour = useWorldStore((s) => s.startTour);
  const setRecruiterMode = useWorldStore((s) => s.setRecruiterMode);

  return (
    <div className="space-y-6">
      {/* Prominent Identity + Portrait */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-5">
        {PROFILE.avatarImageUrl ? (
          <img
            src={PROFILE.avatarImageUrl}
            alt={PROFILE.fullName}
            className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl object-cover border-2 border-[var(--border-accent)] shadow-md shrink-0"
          />
        ) : (
          <div className="flex h-24 w-24 sm:h-28 sm:w-28 shrink-0 flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-accent)] bg-amber-600/8 text-center">
            <User className="h-8 w-8 text-[var(--accent-cyan)]" />
            <span className="font-mono-code mt-1 text-[9px] uppercase text-[var(--text-muted)]">
              Photo
            </span>
          </div>
        )}
        <div className="space-y-1">
          <p className="font-mono-code text-xs uppercase tracking-[0.14em] text-[var(--accent-cyan)]">
            {PROFILE.currentStage}
          </p>
          <h3 className="font-display text-2xl sm:text-[26px] font-semibold leading-tight text-[var(--text-primary)]">
            {PROFILE.introGreeting}
          </h3>
          <p className="text-sm text-[var(--text-muted)]">
            {PROFILE.location} · Class of {PROFILE.graduationYear}
          </p>
        </div>
      </div>

      {/* Clear Intro Copy */}
      <div className="space-y-3">
        <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
          {PROFILE.introLead}
        </p>
        <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
          {PROFILE.positioningStatement}
        </p>
        <p className="font-display text-base font-medium text-[var(--text-primary)]">
          {PROFILE.introClosing}
        </p>
      </div>

      {/* Quick Key Highlights Strip */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3 rounded-2xl border border-[var(--border-glass)] bg-[var(--surface-glass-card)] p-3 sm:p-4">
        <div>
          <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[var(--text-muted)]">CGPA</div>
          <div className="font-display mt-0.5 text-lg sm:text-xl font-semibold text-[var(--accent-cyan)]">
            9.06
          </div>
          <div className="text-[10px] sm:text-[11px] text-[var(--text-muted)]">6 semesters</div>
        </div>
        <div>
          <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[var(--text-muted)]">Builds</div>
          <div className="font-display mt-0.5 text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
            {PROJECTS.length}
          </div>
          <div className="text-[10px] sm:text-[11px] text-[var(--text-muted)]">Featured apps</div>
        </div>
        <div>
          <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[var(--text-muted)]">Award</div>
          <div className="font-display mt-0.5 text-lg sm:text-xl font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
            SIH ’25
          </div>
          <div className="text-[10px] sm:text-[11px] text-[var(--text-muted)]">Winner</div>
        </div>
      </div>

      {/* Role Chips */}
      <div className="flex flex-wrap gap-2">
        {PROFILE.roles.map((role) => (
          <span
            key={role}
            className="rounded-xl border border-[var(--border-glass)] bg-[var(--surface-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
          >
            {role}
          </span>
        ))}
      </div>

      {/* Two Primary Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <button
          type="button"
          onClick={() => focusLocation('lab')}
          className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border-accent)] bg-amber-600/18 px-5 py-3 text-sm font-semibold text-[var(--accent-cyan)] hover:bg-amber-600/26 transition cursor-pointer"
        >
          <Compass className="h-4 w-4" />
          Explore My Projects
        </button>

        {PROFILE.resumeUrl ? (
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border-glass)] bg-[var(--surface-subtle)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--border-accent)] hover:bg-[var(--surface-hover)] transition"
          >
            <FileText className="h-4 w-4" />
            View My Resume
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setRecruiterMode(true)}
            className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border-glass)] bg-[var(--surface-subtle)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-hover)] transition cursor-pointer"
          >
            <FileText className="h-4 w-4" />
            View My Resume
          </button>
        )}
      </div>

      {/* Guided Tour CTA */}
      <button
        type="button"
        onClick={startTour}
        className="flex w-full items-center justify-between rounded-xl border border-[var(--border-glass)] bg-[var(--surface-subtle)] px-4 py-3 text-sm text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] transition cursor-pointer"
      >
        <span>Take a guided tour across all 6 destinations</span>
        <ArrowRight className="h-4 w-4 text-[var(--accent-cyan)]" />
      </button>
    </div>
  );
};

const LabContent: React.FC = () => {
  const setSelectedProjectId = useWorldStore((s) => s.setSelectedProjectId);
  const selectedSkillId = useWorldStore((s) => s.selectedSkillId);
  const setSelectedSkillId = useWorldStore((s) => s.setSelectedSkillId);

  const activeSkill = ALL_SKILLS.find((s) => s.id === selectedSkillId);

  return (
    <div className="space-y-5">
      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
        Six software engineering builds spanning full-stack web apps, SaaS, mobile, and local-first RAG AI. Click any exhibition card to open full screenshots, features, and architecture notes.
      </p>

      {activeSkill && (
        <div className="flex items-center justify-between rounded-xl border border-[var(--border-accent)] bg-amber-600/12 px-4 py-2.5 text-sm">
          <span className="text-[var(--text-secondary)]">
            Highlighting projects using{' '}
            <strong className="text-[var(--accent-cyan)]">{activeSkill.name}</strong>
          </span>
          <button
            type="button"
            onClick={() => setSelectedSkillId(null)}
            className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            Clear filter
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {PROJECTS.map((project) => {
          const isMatch =
            selectedSkillId === null || project.skillIds.includes(selectedSkillId);
          const previewUrl = project.screenshots[0]?.url ?? null;

          return (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProjectId(project.id)}
              className={`group w-full text-left rounded-2xl border overflow-hidden flex flex-col transition-all cursor-pointer ${
                isMatch
                  ? 'border-[var(--border-glass)] bg-[var(--surface-glass-card)] hover:border-[var(--border-accent)] hover:bg-[var(--surface-glass)] shadow-sm'
                  : 'border-[var(--border-glass)] bg-transparent opacity-45 hover:opacity-85'
              }`}
            >
              {/* Screenshot Thumbnail Preview */}
              {previewUrl && (
                <div className="w-full h-32 bg-stone-900/12 border-b border-[var(--border-glass)] overflow-hidden flex items-center justify-center p-1.5">
                  <img
                    src={previewUrl}
                    alt={`${project.name} preview`}
                    className="max-w-full max-h-full object-contain rounded-md group-hover:scale-[1.03] transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
              )}

              <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {project.category}
                    </span>
                    {project.badge && (
                      <span className="rounded-full bg-emerald-600/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                        {project.badge}
                      </span>
                    )}
                  </div>
                  <h4 className="font-display mt-1 text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)] transition-colors">
                    {project.name}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {project.tagline}
                  </p>
                </div>

                <div className="flex items-end justify-between gap-2 pt-2 border-t border-[var(--border-glass)]">
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-stone-500/10 px-2 py-0.5 font-mono-code text-[10px] text-[var(--text-secondary)]"
                      >
                        {t}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-1 py-0.5 font-mono-code text-[10px] text-[var(--text-muted)]">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-cyan)] group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const CoreContent: React.FC = () => {
  const selectedSkillId = useWorldStore((s) => s.selectedSkillId);
  const setSelectedSkillId = useWorldStore((s) => s.setSelectedSkillId);
  const setSelectedProjectId = useWorldStore((s) => s.setSelectedProjectId);

  const matchingProjects = useMemo(() => {
    if (!selectedSkillId) return [];
    return PROJECTS.filter((p) => p.skillIds.includes(selectedSkillId));
  }, [selectedSkillId]);

  const activeSkill = ALL_SKILLS.find((s) => s.id === selectedSkillId);

  return (
    <div className="space-y-5">
      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
        Organized honestly by ecosystem without arbitrary skill percentages. Select any technology below to discover every project that uses it — connected directly to project data.
      </p>

      {/* Connected Projects Result Card */}
      {activeSkill && (
        <div className="rounded-2xl border border-[var(--border-accent)] bg-amber-600/10 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[var(--accent-cyan)]" />
              <span className="font-display text-sm font-semibold text-[var(--text-primary)]">
                {activeSkill.name}
                {activeSkill.note ? ` (${activeSkill.note})` : ''}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSelectedSkillId(null)}
              className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              Reset
            </button>
          </div>
          {matchingProjects.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {matchingProjects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedProjectId(proj.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-accent)] bg-[var(--surface-glass-strong)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-cyan)] hover:bg-amber-600/20 cursor-pointer"
                >
                  {proj.name}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[var(--text-muted)]">
              Foundational skill practiced across coursework, problem solving, and daily development workflow.
            </p>
          )}
        </div>
      )}

      {/* Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {SKILL_CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            className="rounded-2xl border border-[var(--border-glass)] bg-[var(--surface-glass-card)] p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <span
                className="h-2.5 w-2.5 rounded-full shrink-0"
                style={{ backgroundColor: cat.color }}
              />
              <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                {cat.name}
              </h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => {
                const isSelected = selectedSkillId === skill.id;
                const usageCount = PROJECTS.filter((p) =>
                  p.skillIds.includes(skill.id)
                ).length;

                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() =>
                      setSelectedSkillId(isSelected ? null : skill.id)
                    }
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs transition cursor-pointer ${
                      isSelected
                        ? 'border-[var(--border-accent)] bg-amber-600/20 text-[var(--accent-cyan)] font-semibold'
                        : 'border-[var(--border-glass)] bg-[var(--surface-glass)] text-[var(--text-secondary)] hover:border-amber-600/50 hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>
                      {skill.name}
                      {skill.note ? ` (${skill.note})` : ''}
                    </span>
                    {usageCount > 0 && (
                      <span className="font-mono-code text-[10px] opacity-70">
                        {usageCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ArchiveContent: React.FC = () => {
  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
        Academic timeline and learning milestones built on a strong foundation in Computer Engineering fundamentals.
      </p>

      {/* Education Timeline */}
      <div className="relative pl-6 border-l-2 border-[var(--border-glass)] space-y-5">
        {EDUCATION.map((edu, idx) => (
          <div key={edu.id} className="relative">
            <span
              className={`absolute -left-[31px] top-2 h-3 w-3 rounded-full border-2 border-[var(--bg-canvas)] ${
                idx === 0 ? 'bg-[var(--accent-cyan)]' : 'bg-[var(--accent-violet)]'
              }`}
            />
            <div className="rounded-2xl border border-[var(--border-glass)] bg-[var(--surface-glass-card)] p-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <h4 className="font-display text-base sm:text-lg font-semibold text-[var(--text-primary)]">
                    {edu.degree}
                  </h4>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {edu.institution}
                    {edu.location ? `, ${edu.location}` : ''}
                  </p>
                </div>
                <span className="font-display self-start shrink-0 rounded-xl border border-[var(--border-accent)] bg-amber-600/12 px-3 py-1 text-base font-bold text-[var(--accent-cyan)]">
                  {edu.scoreValue}
                </span>
              </div>
              <p className="font-mono-code mt-2 text-xs text-[var(--text-muted)]">
                {edu.period} · {edu.scoreLabel}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {edu.details}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const TowerContent: React.FC = () => {
  const openLightbox = useWorldStore((s) => s.openLightbox);
  const setSelectedProjectId = useWorldStore((s) => s.setSelectedProjectId);

  return (
    <div className="space-y-5">
      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
        Recognitions earned through hackathons and research competitions. Click any certificate preview to open the full high-resolution viewer.
      </p>

      <div className="space-y-4">
        {ACHIEVEMENTS.map((ach, idx) => {
          const isPdf = Boolean(ach.certificateUrl?.toLowerCase().endsWith('.pdf'));

          return (
            <div
              key={ach.id}
              className="rounded-2xl border border-[var(--border-glass)] bg-[var(--surface-glass-card)] overflow-hidden"
            >
              <div className="p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  {/* Live Certificate Thumbnail Preview */}
                  {ach.certificateUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        openLightbox({
                          title: ach.title,
                          subtitle: `${ach.subtitle} · ${ach.date}`,
                          imageUrl: ach.certificateUrl,
                          placeholderNote: ach.placeholderNote,
                        })
                      }
                      className="shrink-0 w-full sm:w-32 h-24 rounded-xl border border-[var(--border-glass)] bg-stone-900/12 overflow-hidden flex items-center justify-center hover:border-[var(--border-accent)] transition cursor-pointer"
                      aria-label={`Open ${ach.title} certificate`}
                    >
                      {isPdf ? (
                        <div className="flex flex-col items-center gap-1 text-[var(--accent-cyan)]">
                          <FileText className="h-7 w-7" />
                          <span className="font-mono-code text-[10px] font-semibold uppercase">
                            PDF View
                          </span>
                        </div>
                      ) : (
                        <img
                          src={ach.certificateUrl}
                          alt={`${ach.title} certificate thumbnail`}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </button>
                  )}

                  <div className="flex-1 min-w-0">
                    <span className="font-mono-code text-[11px] uppercase tracking-[0.12em] text-[var(--accent-violet)]">
                      {ach.tier} · {ach.date}
                    </span>
                    <h4 className="font-display mt-1 text-lg font-semibold text-[var(--text-primary)] flex items-center gap-2">
                      <Award
                        className={`h-5 w-5 shrink-0 ${
                          idx === 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-[var(--accent-violet)]'
                        }`}
                      />
                      {ach.title}
                    </h4>
                    <p className="text-sm font-medium text-[var(--text-secondary)]">
                      {ach.subtitle}
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {ach.summary}
                </p>

                <div className="flex flex-wrap gap-2.5 pt-1">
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
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-glass)] bg-[var(--surface-glass)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-accent)] cursor-pointer"
                  >
                    <ImageIcon className="h-4 w-4 text-[var(--accent-cyan)]" />
                    {ach.certificateUrl ? 'Open Full Certificate' : 'Certificate Placeholder'}
                  </button>

                  {ach.relatedProjectId && (
                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(ach.relatedProjectId!)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-accent)] bg-amber-600/14 px-3.5 py-2 text-xs font-semibold text-[var(--accent-cyan)] hover:bg-amber-600/24 cursor-pointer"
                    >
                      Open EcoFarming Project
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const PortalContent: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ type: 'idle' | 'info' | 'sent' | 'error'; text: string }>({
    type: 'idle',
    text: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const linkIcon = (id: string) => {
    switch (id) {
      case 'email':
        return <Mail className="h-4 w-4 text-[var(--accent-cyan)]" />;
      case 'linkedin':
        return <Linkedin className="h-4 w-4 text-[var(--accent-cyan)]" />;
      case 'github':
        return <Github className="h-4 w-4 text-[var(--accent-cyan)]" />;
      default:
        return <FileText className="h-4 w-4 text-[var(--accent-violet)]" />;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({
        type: 'error',
        text: 'Please fill in your name, email, and message.',
      });
      return;
    }

    const endpoint = PROFILE.contactFormConfig.endpoint;
    if (!endpoint) {
      setStatus({
        type: 'info',
        text:
          'Message delivery is not yet connected to a live email backend. To enable submissions without faking success, configure `PROFILE.contactFormConfig.endpoint` in src/data/profile.ts (e.g., Formspree or a Vercel serverless route).',
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      if (!res.ok) throw new Error('Network error');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setStatus({
        type: 'sent',
        text: 'Thank you! Your message has been sent.',
      });
    } catch {
      setStatus({
        type: 'error',
        text: 'Could not send message right now. Please reach out directly via email or LinkedIn above.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-base font-medium leading-relaxed text-[var(--text-primary)]">
        {PROFILE.contactMessage}
      </p>

      {/* Spacious 2-Column Contact Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {CONTACT_LINKS.map((item) =>
          item.href ? (
            <a
              key={item.id}
              href={item.href}
              target={item.id === 'email' ? undefined : '_blank'}
              rel="noreferrer"
              className="group flex items-start justify-between gap-3 rounded-2xl border border-[var(--border-glass)] bg-[var(--surface-glass-card)] p-4 hover:border-[var(--border-accent)] hover:bg-[var(--surface-glass)] transition"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                  {linkIcon(item.id)}
                  {item.label}
                </div>
                <p className="mt-1 text-xs text-[var(--text-muted)] truncate">
                  {item.value}
                </p>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-cyan)] mt-0.5" />
            </a>
          ) : (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-2xl border border-dashed border-[var(--border-glass)] p-4 text-sm"
            >
              <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                {linkIcon(item.id)}
                {item.label}
              </span>
              <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                Placeholder
              </span>
            </div>
          )
        )}
      </div>

      {/* Roomy Contact Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-3 pt-4 border-t border-[var(--border-glass)]"
        noValidate
      >
        <div className="flex items-center justify-between">
          <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
            Send a Message
          </h4>
          {!PROFILE.contactFormConfig.endpoint && (
            <span className="font-mono-code text-[10px] uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Backend setup optional
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-[var(--border-glass)] bg-[var(--surface-glass-card)] px-3.5 py-2.5 text-base sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
          />
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-[var(--border-glass)] bg-[var(--surface-glass-card)] px-3.5 py-2.5 text-base sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
          />
        </div>
        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full rounded-xl border border-[var(--border-glass)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-base sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
        />
        <textarea
          rows={4}
          placeholder="Write your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full resize-none rounded-xl border border-[var(--border-glass)] bg-[var(--surface-glass-card)] px-3.5 py-2.5 text-base sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
        />

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-accent)] bg-amber-600/18 px-5 py-3 text-sm font-semibold text-[var(--accent-cyan)] hover:bg-amber-600/26 disabled:opacity-50 transition cursor-pointer"
        >
          <Send className="h-4 w-4" />
          {submitting ? 'Sending...' : 'Send Message'}
        </button>

        {status.type !== 'idle' && (
          <div
            className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
              status.type === 'sent'
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : status.type === 'error'
                ? 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                : 'border-amber-500/40 bg-amber-500/10 text-[var(--text-secondary)]'
            }`}
          >
            <Info className="h-4 w-4 shrink-0 mt-0.5 text-[var(--accent-cyan)]" />
            <span>{status.text}</span>
          </div>
        )}
      </form>
    </div>
  );
};

const MobilePeekContent: React.FC<{ locId: string; onExpand: () => void }> = ({
  locId,
  onExpand,
}) => {
  const setSelectedProjectId = useWorldStore((s) => s.setSelectedProjectId);

  if (locId === 'hub') {
    return (
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          {PROFILE.avatarImageUrl ? (
            <img
              src={PROFILE.avatarImageUrl}
              alt={PROFILE.fullName}
              className="h-10 w-10 rounded-xl object-cover border border-[var(--border-accent)] shrink-0"
            />
          ) : null}
          <div className="min-w-0">
            <p className="font-display text-xs font-semibold text-[var(--text-primary)] truncate">
              {PROFILE.fullName}
            </p>
            <p className="text-[11px] text-[var(--text-muted)] truncate">
              CGPA 9.06 · {PROJECTS.length} Builds · SIH ’25 Winner
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onExpand}
          className="shrink-0 inline-flex items-center gap-1 rounded-xl border border-[var(--border-accent)] bg-amber-600/15 px-3 py-1.5 text-[11px] font-semibold text-[var(--accent-cyan)] cursor-pointer"
        >
          About
          <ChevronUp className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  if (locId === 'lab') {
    return (
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        {PROJECTS.map((proj) => (
          <button
            key={proj.id}
            type="button"
            onClick={() => setSelectedProjectId(proj.id)}
            className="shrink-0 rounded-xl border border-[var(--border-glass)] bg-[var(--surface-glass-card)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-primary)] hover:border-[var(--border-accent)] whitespace-nowrap cursor-pointer"
          >
            {proj.name}
          </button>
        ))}
      </div>
    );
  }

  if (locId === 'core') {
    return (
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar min-w-0">
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={onExpand}
              className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-glass)] bg-[var(--surface-glass-card)] px-2.5 py-1 text-[10.5px] text-[var(--text-secondary)] whitespace-nowrap cursor-pointer"
            >
              <span
                className="h-1.5 w-1.5 rounded-full shrink-0"
                style={{ backgroundColor: cat.color }}
              />
              {cat.shortName}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (locId === 'archive') {
    const primary = EDUCATION[0];
    return (
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-display text-xs font-semibold text-[var(--text-primary)] truncate">
            {primary.degree}
          </p>
          <p className="text-[11px] text-[var(--text-muted)] truncate">
            {primary.period} · {primary.scoreLabel}
          </p>
        </div>
        <span className="shrink-0 rounded-xl border border-[var(--border-accent)] bg-amber-600/12 px-2.5 py-1 font-display text-sm font-bold text-[var(--accent-cyan)]">
          {primary.scoreValue}
        </span>
      </div>
    );
  }

  if (locId === 'tower') {
    return (
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {ACHIEVEMENTS.map((ach, i) => (
          <button
            key={ach.id}
            type="button"
            onClick={onExpand}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-glass)] bg-[var(--surface-glass-card)] px-2.5 py-1.5 text-[11px] text-[var(--text-primary)] whitespace-nowrap cursor-pointer"
          >
            <Award
              className={`h-3 w-3 shrink-0 ${
                i === 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-[var(--accent-violet)]'
              }`}
            />
            {ach.title}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
      {CONTACT_LINKS.map((item) =>
        item.href ? (
          <a
            key={item.id}
            href={item.href}
            target={item.id === 'email' ? undefined : '_blank'}
            rel="noreferrer"
            className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-glass)] bg-[var(--surface-glass-card)] px-3 py-1.5 text-[11px] font-medium text-[var(--text-primary)] hover:border-[var(--border-accent)]"
          >
            {item.id === 'email' ? (
              <Mail className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            ) : item.id === 'linkedin' ? (
              <Linkedin className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            ) : item.id === 'github' ? (
              <Github className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            ) : (
              <FileText className="h-3.5 w-3.5 text-[var(--accent-violet)]" />
            )}
            {item.label}
          </a>
        ) : null
      )}
    </div>
  );
};

export const LocationPanel: React.FC = () => {
  const activeLocation = useWorldStore((s) => s.activeLocation);
  const recruiterMode = useWorldStore((s) => s.recruiterMode);
  const returnToOverview = useWorldStore((s) => s.returnToOverview);
  const panelExpanded = useWorldStore((s) => s.panelExpanded);
  const setPanelExpanded = useWorldStore((s) => s.setPanelExpanded);

  const tourActive = useWorldStore((s) => s.tourActive);
  const tourPaused = useWorldStore((s) => s.tourPaused);
  const tourStep = useWorldStore((s) => s.tourStep);
  const toggleTourPause = useWorldStore((s) => s.toggleTourPause);
  const nextTourStep = useWorldStore((s) => s.nextTourStep);
  const prevTourStep = useWorldStore((s) => s.prevTourStep);
  const stopTour = useWorldStore((s) => s.stopTour);

  const { width, height } = useViewport();
  const isSheetMode = width < 768;
  const isShortLandscape = isSheetMode && height < 500;
  const dragStartY = useRef<number | null>(null);

  const loc = activeLocation ? LOCATION_MAP[activeLocation] : null;

  const handleTouchStart = (e: React.TouchEvent) => {
    dragStartY.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (dragStartY.current === null) return;
    const endY = e.changedTouches[0]?.clientY ?? dragStartY.current;
    const deltaY = endY - dragStartY.current;
    dragStartY.current = null;

    if (deltaY < -36 && !panelExpanded) {
      setPanelExpanded(true);
    } else if (deltaY > 85 && !panelExpanded) {
      returnToOverview();
    } else if (deltaY > 36 && panelExpanded) {
      setPanelExpanded(false);
    }
  };

  return (
    <AnimatePresence>
      {loc && !recruiterMode && (
        <motion.aside
          key={loc.id}
          initial={isSheetMode ? { opacity: 0, y: 40 } : { opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={isSheetMode ? { opacity: 0, y: 40 } : { opacity: 0, x: 32 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className={
            isSheetMode
              ? 'fixed z-30 left-2.5 right-2.5 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] flex flex-col rounded-t-3xl rounded-b-2xl glass-panel-strong overflow-hidden transition-[max-height] duration-300 ease-out'
              : 'fixed z-30 right-4 lg:right-5 top-[6.25rem] w-[400px] lg:w-[540px] xl:w-[620px] max-h-[calc(100dvh-11.25rem)] flex flex-col rounded-2xl glass-side-panel overflow-hidden'
          }
          style={
            isSheetMode
              ? {
                  maxHeight: panelExpanded
                    ? 'calc(100dvh - 10.6rem - env(safe-area-inset-top) - env(safe-area-inset-bottom))'
                    : isShortLandscape
                    ? '108px'
                    : '215px',
                }
              : undefined
          }
          aria-label={`${loc.name} details panel`}
        >
          {/* Mobile Swipeable Handle + Header */}
          {isSheetMode ? (
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="shrink-0 select-none touch-pan-y"
            >
              <button
                type="button"
                onClick={() => setPanelExpanded(!panelExpanded)}
                aria-expanded={panelExpanded}
                aria-label={panelExpanded ? 'Collapse details panel' : 'Expand details panel'}
                className="flex w-full justify-center pt-2 pb-1 cursor-pointer"
              >
                <span className="h-1 w-11 rounded-full bg-[var(--text-muted)]/45" />
              </button>

              <div className="flex items-center justify-between gap-2 px-4 pb-2.5 pt-0.5 border-b border-[var(--border-glass)]">
                <div
                  className="min-w-0 flex-1 cursor-pointer"
                  onClick={() => setPanelExpanded(!panelExpanded)}
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{ backgroundColor: loc.accentHex }}
                    />
                    <span className="font-mono-code text-[9.5px] uppercase tracking-[0.12em] text-[var(--text-muted)] truncate">
                      0{loc.order}/06 · {loc.subtitle}
                    </span>
                  </div>
                  <h2 className="font-display mt-0.5 text-base font-semibold text-[var(--text-primary)] truncate">
                    {loc.name}
                  </h2>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPanelExpanded(!panelExpanded)}
                    aria-expanded={panelExpanded}
                    aria-label={panelExpanded ? 'Collapse to show 3D view' : 'Expand full details'}
                    className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-accent)] bg-amber-600/12 px-2.5 py-1.5 text-[11px] font-semibold text-[var(--accent-cyan)] hover:bg-amber-600/20 cursor-pointer"
                  >
                    {panelExpanded ? (
                      <>
                        <ChevronDown className="h-3.5 w-3.5" />
                        <span>3D</span>
                      </>
                    ) : (
                      <>
                        <ChevronUp className="h-3.5 w-3.5" />
                        <span>Expand</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={returnToOverview}
                    className="rounded-xl p-1.5 text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] cursor-pointer"
                    aria-label="Return to world overview"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Desktop Editorial Header */
            <div className="flex items-start justify-between gap-4 px-6 lg:px-7 py-5 border-b border-[var(--border-glass)] shrink-0">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: loc.accentHex }}
                  />
                  <span className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] truncate">
                    0{loc.order} / 06 · {loc.subtitle}
                  </span>
                </div>
                <h2 className="font-display mt-1.5 text-xl lg:text-2xl font-semibold text-[var(--text-primary)] truncate">
                  {loc.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={returnToOverview}
                className="rounded-xl p-2 text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
                aria-label="Return to world overview"
                title="Close & return to overview (ESC)"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          )}

          {/* Body: Compact Peek on Mobile vs Full Scrollable Details */}
          {isSheetMode && !panelExpanded ? (
            !isShortLandscape && (
              <div className="px-4 py-3 shrink-0">
                <MobilePeekContent
                  locId={loc.id}
                  onExpand={() => setPanelExpanded(true)}
                />
              </div>
            )
          ) : (
            <div className="panel-scroll overflow-y-auto px-4 md:px-6 lg:px-7 py-4 md:py-6 flex-1 min-h-0">
              {loc.id === 'hub' && <HubContent />}
              {loc.id === 'lab' && <LabContent />}
              {loc.id === 'core' && <CoreContent />}
              {loc.id === 'archive' && <ArchiveContent />}
              {loc.id === 'tower' && <TowerContent />}
              {loc.id === 'portal' && <PortalContent />}
            </div>
          )}

          {/* Integrated Mobile Guided Tour Control Strip (zero overlap!) */}
          {isSheetMode && tourActive && (
            <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-t border-[var(--border-glass)] bg-[var(--surface-subtle)] shrink-0">
              <span className="font-mono-code text-[10px] uppercase tracking-[0.12em] text-[var(--accent-cyan)] whitespace-nowrap">
                Tour {tourStep + 1}/{LOCATIONS.length}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={prevTourStep}
                  disabled={tourStep === 0}
                  className="rounded-lg border border-[var(--border-glass)] p-1.5 text-[var(--text-secondary)] disabled:opacity-35 cursor-pointer"
                  aria-label="Previous tour stop"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={toggleTourPause}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-glass)] px-2 py-1 text-[10.5px] text-[var(--text-primary)] cursor-pointer"
                  aria-label={tourPaused ? 'Resume tour' : 'Pause tour'}
                >
                  {tourPaused ? (
                    <>
                      <Play className="h-3 w-3" /> Play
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
                  className="rounded-lg border border-[var(--border-glass)] p-1.5 text-[var(--text-secondary)] cursor-pointer"
                  aria-label="Next tour stop"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={stopTour}
                  className="ml-1 rounded-lg px-2 py-1 text-[10.5px] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  Exit
                </button>
              </div>
            </div>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
