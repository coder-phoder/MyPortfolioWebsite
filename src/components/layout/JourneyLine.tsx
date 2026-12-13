import React, { useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { journeyColorsAt } from '../../utils/scroll';

/**
 * The Line — the site's spine. Scroll progress drives the entire palette
 * (Ahmedabad ember → violet → Paderborn sky) via CSS variables, and the
 * fixed rail shows live latitude along the journey.
 */
export const JourneyLine: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });
  const lat = useTransform(smooth, (v) => `${(23.03 + v * 28.69).toFixed(2)}° N`);

  useEffect(() => {
    let raf = 0;
    let scheduled = false;
    const apply = () => {
      scheduled = false;
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const p = window.scrollY / max;
      const c = journeyColorsAt(p);
      const root = document.documentElement.style;
      root.setProperty('--accent-rgb', c.accent.map(Math.round).join(' '));
      root.setProperty('--accent-secondary-rgb', c.secondary.map(Math.round).join(' '));
      root.setProperty('--accent-tertiary-rgb', c.tertiary.map(Math.round).join(' '));
      raf = 0;
    };
    const onScroll = () => {
      if (!scheduled) {
        scheduled = true;
        raf = requestAnimationFrame(apply);
      }
    };
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed right-4 lg:right-6 top-1/2 z-40 hidden md:flex -translate-y-1/2 flex-col items-center gap-3"
      aria-hidden="true"
    >
      <span className="font-mono text-[9px] tracking-widest text-zinc-500 [writing-mode:vertical-rl] rotate-180">
        51.72°N PADERBORN
      </span>
      <div className="journey-line-track relative h-44 w-[3px] rounded-full overflow-hidden">
        <motion.div
          className="journey-line-fill absolute inset-0 origin-top rounded-full"
          style={{ scaleY: smooth }}
        />
      </div>
      <span className="font-mono text-[9px] tracking-widest text-zinc-500 [writing-mode:vertical-rl] rotate-180">
        23.03°N AHMEDABAD
      </span>
      <motion.span className="font-mono text-[10px] tabular-nums text-accent">{lat}</motion.span>
    </div>
  );
};
