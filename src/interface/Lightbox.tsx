import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Image as ImageIcon, ExternalLink, FileText } from 'lucide-react';
import { useWorldStore } from '../store/worldStore';

export const Lightbox: React.FC = () => {
  const lightboxItem = useWorldStore((s) => s.lightboxItem);
  const closeLightbox = useWorldStore((s) => s.closeLightbox);

  const isPdf = Boolean(
    lightboxItem?.imageUrl?.toLowerCase().endsWith('.pdf')
  );

  return (
    <AnimatePresence>
      {lightboxItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-2.5 sm:p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[92dvh] flex flex-col rounded-2xl glass-panel-strong overflow-hidden"
          >
            <div className="flex items-center justify-between gap-2 sm:gap-3 px-4 sm:px-5 py-3 sm:py-3.5 border-b border-[var(--border-glass)] shrink-0">
              <div className="min-w-0">
                <h3 className="font-display text-sm font-semibold text-[var(--text-primary)] truncate">
                  {lightboxItem.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-[var(--text-muted)] truncate">
                  {lightboxItem.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {lightboxItem.imageUrl && (
                  <a
                    href={lightboxItem.imageUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open original file"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-glass)] bg-[var(--surface-subtle)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-primary)] hover:border-[var(--border-accent)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                    <span className="hidden sm:inline">Open Original</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] cursor-pointer"
                  aria-label="Close viewer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="panel-scroll overflow-y-auto p-3.5 sm:p-6 flex-1 min-h-0">
              {lightboxItem.imageUrl ? (
                isPdf ? (
                  <div className="space-y-3">
                    <iframe
                      src={lightboxItem.imageUrl}
                      title={lightboxItem.title}
                      className="w-full h-[58dvh] sm:h-[65vh] rounded-xl border border-[var(--border-glass)] bg-white"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-1.5">
                        <FileText className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                        PDF Certificate Document
                      </span>
                      <a
                        href={lightboxItem.imageUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[var(--accent-cyan)] hover:underline"
                      >
                        Download / open in new tab
                      </a>
                    </div>
                  </div>
                ) : (
                  <img
                    src={lightboxItem.imageUrl}
                    alt={lightboxItem.title}
                    className="w-full max-h-[65dvh] sm:max-h-[68vh] object-contain rounded-xl border border-[var(--border-glass)] bg-stone-900/20"
                  />
                )
              ) : (
                <div className="flex flex-col items-center justify-center h-64 rounded-xl border border-dashed border-[var(--border-glass)] bg-[var(--surface-subtle)] text-center px-6">
                  <ImageIcon className="h-9 w-9 text-[var(--text-muted)] mb-3" />
                  <p className="font-display text-sm font-medium text-[var(--text-primary)]">
                    Certificate / Photograph Placeholder
                  </p>
                  <p className="mt-1.5 text-xs text-[var(--text-muted)] max-w-md leading-relaxed">
                    {lightboxItem.placeholderNote}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
