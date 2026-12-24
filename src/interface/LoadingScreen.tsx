import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BrandLogo } from '../components/BrandLogo';
import { PROFILE } from '../data/profile';
import { useWorldStore } from '../store/worldStore';

export const LoadingScreen: React.FC = () => {
  const loadingComplete = useWorldStore((s) => s.loadingComplete);
  const worldReady = useWorldStore((s) => s.worldReady);
  const fallback2D = useWorldStore((s) => s.fallback2D);
  const setLoadingComplete = useWorldStore((s) => s.setLoadingComplete);
  const [progress, setProgress] = useState(14);

  useEffect(() => {
    const start = Date.now();
    const timer = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const target = worldReady || fallback2D ? 100 : 88;
      setProgress((prev) => {
        const next = Math.min(target, prev + (elapsed > 500 ? 18 : 11));
        if (next >= 100) {
          window.clearInterval(timer);
          window.setTimeout(() => setLoadingComplete(true), 240);
        }
        return next;
      });
    }, 90);

    const hardStop = window.setTimeout(() => {
      setProgress(100);
      setLoadingComplete(true);
    }, 2600);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(hardStop);
    };
  }, [worldReady, fallback2D, setLoadingComplete]);

  return (
    <AnimatePresence>
      {!loadingComplete && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#e8d2b0] via-[#f2e4ca] to-[#e7d0ad] text-[#2b1d12] px-6"
          role="status"
          aria-live="polite"
          aria-label="Loading ROHIT.WORLD"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center text-center"
          >
            <BrandLogo size={54} compact className="mb-6" />
            <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.22em] text-[#2b1d12]">
              ROHIT<span className="text-[#9a3412]">.</span>WORLD
            </h1>
            <p className="mt-2 text-xs sm:text-sm tracking-[0.06em] text-[#5e442d]">
              {PROFILE.tagline}
            </p>

            <div className="mt-8 w-56 h-[2px] rounded-full bg-[#7c5835]/20 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#9a3412] to-[#b45309]"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
            <span className="font-mono-code mt-3 text-[11px] text-[#6d5036]">
              Entering civilisation · {Math.round(progress)}%
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
