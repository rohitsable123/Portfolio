import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Radio } from 'lucide-react';
import { SECRET_NOTE } from '../data/profile';
import { useWorldStore } from '../store/worldStore';

export const SecretModal: React.FC = () => {
  const secretOpen = useWorldStore((s) => s.secretOpen);
  const setSecretOpen = useWorldStore((s) => s.setSecretOpen);

  return (
    <AnimatePresence>
      {secretOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[65] flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
          onClick={() => setSecretOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Hidden transmission note"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="panel-scroll w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-2xl glass-panel-strong p-5 sm:p-6"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2 text-[var(--accent-cyan)]">
                <Radio className="h-4 w-4" />
                <span className="font-mono-code text-[11px] uppercase tracking-[0.16em]">
                  {SECRET_NOTE.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSecretOpen(false)}
                className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] cursor-pointer"
                aria-label="Close note"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {SECRET_NOTE.message}
            </p>
            <p className="mt-4 font-display text-sm font-medium text-[var(--text-primary)]">
              {SECRET_NOTE.signature}
            </p>
            <p className="mt-3 font-mono-code text-[10px] text-[var(--text-muted)]">
              Tip: Press <kbd className="rounded border border-[var(--border-glass)] px-1 py-0.5">`</kbd> anytime to open the developer terminal.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
