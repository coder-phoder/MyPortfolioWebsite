import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export const Preloader: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(14);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const t1 = window.setTimeout(() => setProgress(62), 140);
    const t2 = window.setTimeout(() => setProgress(100), 420);
    const t3 = window.setTimeout(() => setVisible(false), 820);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#05060a]"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center gap-5"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl border border-white/15 bg-white/[0.04] flex items-center justify-center font-display font-extrabold text-sm tracking-tight text-white">
                KP
              </div>
              <div className="font-mono text-xs tracking-[0.26em] uppercase text-zinc-400">
                Krish Parikh // Paderborn
              </div>
            </div>

            <div className="w-48 h-[2px] rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background:
                    'linear-gradient(90deg, rgb(var(--accent-rgb)), rgb(var(--accent-secondary-rgb)))',
                }}
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <span className="font-mono text-[11px] tabular-nums text-zinc-500">
              {String(progress).padStart(3, '0')}%
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
