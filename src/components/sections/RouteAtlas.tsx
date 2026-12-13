import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, MotionValue } from 'framer-motion';
import { TIMELINE_ENTRIES } from '../../data/portfolioData';

const WAYPOINTS = [
  { lat: '23.03° N', city: 'Ahmedabad', sub: 'where it began' },
  { lat: '28.61° N', city: 'New Delhi', sub: 'top 5 nationally' },
  { lat: '34.05° N', city: 'The Arena', sub: 'rank #1' },
  { lat: '46.20° N', city: 'Paderborn', sub: 'the crossing' },
];

function Waypoint({ w, progress, range }: { w: (typeof WAYPOINTS)[number]; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.25, 1]);
  const scale = useTransform(progress, range, [1, 1.18]);
  return (
    <motion.div style={{ opacity, scale }} className="flex flex-col items-center gap-1 text-center">
      <span className="journey-dot h-2 w-2 rounded-full bg-white/80 shadow-[0_0_10px_rgb(var(--accent-rgb)/0.9)]" />
      <span className="font-mono text-[9px] text-zinc-500">{w.lat}</span>
      <span className="font-display text-xs sm:text-sm font-bold text-white">{w.city}</span>
      <span className="hidden sm:block font-mono text-[9px] text-zinc-500">{w.sub}</span>
    </motion.div>
  );
}

export const RouteAtlas: React.FC = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 40%'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const [active, setActive] = useState(0);

  return (
    <section id="journey" className="relative px-4 sm:px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="max-w-3xl text-lg sm:text-xl leading-relaxed text-zinc-300">
          <span className="font-serif italic text-accent-gradient">Every life has a latitude.</span> Mine moved
          28 degrees north — from the heat of Ahmedabad to the slate roofs of Paderborn. Scroll the
          crossing.
        </p>

        {/* Horizontal route arc (desktop) */}
        <div ref={ref} className="relative mt-14 hidden md:block">
          <div className="absolute left-4 right-4 top-4 h-px bg-white/[0.1]" />
          <motion.div
            className="absolute left-4 right-4 top-4 h-[2px] origin-left rounded-full"
            style={{
              scaleX: smooth,
              background: 'linear-gradient(90deg, rgb(var(--accent-rgb)), rgb(var(--accent-secondary-rgb)), rgb(var(--accent-tertiary-rgb)))',
              boxShadow: '0 0 14px rgb(var(--accent-rgb)/0.6)',
            }}
          />
          <div className="relative flex justify-between px-2">
            {WAYPOINTS.map((w, i) => (
              <Waypoint key={w.city} w={w} progress={scrollYProgress} range={[i * 0.22, i * 0.22 + 0.25]} />
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {TIMELINE_ENTRIES.map((entry, i) => (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              onViewportEnter={() => setActive(Math.min(i, 3))}
              className={`rounded-2xl border p-6 sm:p-7 transition-colors duration-500 ${
                active === Math.min(i, 3)
                  ? 'border-accent/40 bg-white/[0.05]'
                  : 'border-white/[0.08] bg-white/[0.02]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-accent">{entry.period}</span>
                {entry.badge && (
                  <span className="rounded-full border border-white/[0.1] bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10px] text-zinc-200">
                    {entry.badge}
                  </span>
                )}
              </div>
              <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-white">{entry.title}</h3>
              <p className="mt-1 text-xs sm:text-sm text-zinc-400">
                {entry.organization} · {entry.location}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300/90">{entry.summary}</p>
              <ul className="mt-4 space-y-1.5 border-t border-white/[0.07] pt-4">
                {entry.bullets.map((b) => (
                  <li key={b} className="flex gap-2 text-xs leading-relaxed text-zinc-400">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
