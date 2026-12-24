import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Terminal } from 'lucide-react';
import { PROFILE, EDUCATION, SECRET_NOTE, CONTACT_LINKS } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES } from '../data/skills';
import { ACHIEVEMENTS } from '../data/achievements';
import { LOCATIONS } from '../data/locations';
import { useWorldStore } from '../store/worldStore';

interface Entry {
  cmd?: string;
  lines: string[];
  accent?: 'cyan' | 'muted' | 'violet';
}

const WELCOME: Entry = {
  lines: [
    'ROHIT.WORLD Developer Terminal v1.0',
    "Type 'help' to list available commands.",
  ],
  accent: 'cyan',
};

export const DeveloperTerminal: React.FC = () => {
  const terminalOpen = useWorldStore((s) => s.terminalOpen);
  const setTerminalOpen = useWorldStore((s) => s.setTerminalOpen);
  const focusLocation = useWorldStore((s) => s.focusLocation);
  const toggleTheme = useWorldStore((s) => s.toggleTheme);
  const startTour = useWorldStore((s) => s.startTour);

  const [history, setHistory] = useState<Entry[]>([WELCOME]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (terminalOpen && typeof window !== 'undefined' && window.innerWidth >= 768) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [terminalOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const [cmd, ...rest] = trimmed.toLowerCase().split(/\s+/);
    const arg = rest.join(' ');

    if (cmd === 'clear') {
      setHistory([WELCOME]);
      setInput('');
      return;
    }

    let lines: string[] = [];
    let accent: Entry['accent'] = 'muted';

    switch (cmd) {
      case 'help':
        accent = 'cyan';
        lines = [
          'Available commands:',
          '  about          — Profile overview',
          '  projects       — List all six projects',
          '  skills         — Technical skills by category',
          '  education      — Academic timeline & CGPA',
          '  achievements   — Hackathons & competitions',
          '  contact        — Contact & form configuration status',
          '  goto <name>    — Visit monument (rajya, shilpa, vidya, gurukul, vijay, sampark)',
          '  theme          — Toggle night / day atmosphere',
          '  tour           — Start guided tour',
          '  whoami         — Quick identity',
          '  secret         — Hidden transmission log',
          '  clear          — Clear terminal output',
        ];
        break;
      case 'whoami':
        lines = [`${PROFILE.fullName} — ${PROFILE.headline} (${PROFILE.location})`];
        break;
      case 'about':
        lines = [
          PROFILE.introGreeting,
          PROFILE.introLead,
          `Stage: ${PROFILE.currentStage} (Graduating ${PROFILE.graduationYear})`,
        ];
        break;
      case 'projects':
        lines = PROJECTS.map(
          (p, i) =>
            `${i + 1}. ${p.name}${p.badge ? ` [${p.badge}]` : ''} — ${p.tagline}`
        );
        break;
      case 'skills':
        lines = SKILL_CATEGORIES.map(
          (c) =>
            `• ${c.shortName}: ${c.skills
              .map((s) => (s.note ? `${s.name} (${s.note})` : s.name))
              .join(', ')}`
        );
        break;
      case 'education':
        lines = EDUCATION.map(
          (e) => `• ${e.degree} — ${e.institution} | ${e.scoreLabel}: ${e.scoreValue}`
        );
        break;
      case 'achievements':
        lines = ACHIEVEMENTS.map(
          (a) => `• ${a.title} (${a.date}) — ${a.subtitle}`
        );
        break;
      case 'contact':
        lines = [
          PROFILE.contactMessage,
          ...CONTACT_LINKS.map((c) => `• ${c.label}: ${c.value}`),
        ];
        break;
      case 'goto': {
        const match = LOCATIONS.find(
          (l) =>
            l.id === arg ||
            l.shortName.toLowerCase() === arg ||
            l.name.toLowerCase().includes(arg)
        );
        if (match && arg) {
          focusLocation(match.id);
          accent = 'cyan';
          lines = [`Navigating camera to ${match.name}...`];
        } else {
          lines = [
            `Unknown destination '${arg}'. Valid: rajya (hub), shilpa (lab), vidya (core), gurukul (archive), vijay (tower), sampark (portal).`,
          ];
        }
        break;
      }
      case 'theme':
        toggleTheme();
        accent = 'cyan';
        lines = ['Switched environment lighting mode.'];
        break;
      case 'tour':
        setTerminalOpen(false);
        startTour();
        accent = 'cyan';
        lines = ['Starting guided tour...'];
        break;
      case 'secret':
        accent = 'violet';
        lines = [SECRET_NOTE.title, SECRET_NOTE.message, SECRET_NOTE.signature];
        break;
      default:
        lines = [
          `Command not recognized: '${trimmed}'. Type 'help' for supported commands.`,
        ];
    }

    setHistory((h) => [...h, { cmd: trimmed, lines, accent }]);
    setInput('');
  };

  return (
    <AnimatePresence>
      {terminalOpen && (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] md:bottom-20 left-2.5 right-2.5 md:right-auto md:left-4 z-50 md:w-[490px] max-h-[calc(100dvh-10.5rem-env(safe-area-inset-top)-env(safe-area-inset-bottom))] flex flex-col rounded-2xl border border-slate-700/80 bg-[#050a14]/95 text-slate-200 shadow-2xl backdrop-blur-xl overflow-hidden"
          role="dialog"
          aria-label="Developer terminal"
        >
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800 bg-slate-900/70">
            <span className="flex items-center gap-2 font-mono-code text-[11px] text-amber-400">
              <Terminal className="h-3.5 w-3.5" />
              rohit@world:~
            </span>
            <button
              type="button"
              onClick={() => setTerminalOpen(false)}
              className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-100 cursor-pointer"
              aria-label="Close terminal"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="panel-scroll h-56 sm:h-64 flex-1 min-h-0 overflow-y-auto px-3.5 sm:px-4 py-3 font-mono-code text-[11px] sm:text-[11.5px] leading-relaxed space-y-2.5">
            {history.map((entry, idx) => (
              <div key={idx} className="space-y-0.5">
                {entry.cmd && (
                  <div className="text-slate-400">
                    <span className="text-amber-400">$</span> {entry.cmd}
                  </div>
                )}
                {entry.lines.map((line, i) => (
                  <div
                    key={i}
                    className={
                      entry.accent === 'cyan'
                        ? 'text-amber-200'
                        : entry.accent === 'violet'
                        ? 'text-violet-300'
                        : 'text-slate-300'
                    }
                  >
                    {line}
                  </div>
                ))}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runCommand(input);
            }}
            className="flex items-center gap-2 border-t border-slate-800 px-4 py-2.5 bg-slate-950/60"
          >
            <span className="font-mono-code text-xs text-amber-400">$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="help | projects | skills | goto shilpa"
              aria-label="Terminal command input"
              className="w-full bg-transparent font-mono-code text-base sm:text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none"
            />
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
