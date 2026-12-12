import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { BookOpen, Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { TIMELINE_ENTRIES } from '../../data/portfolioData';
import { TimelineEntry } from '../../types/portfolio';
import { SpotlightCard } from '../ui/SpotlightCard';
import { SectionHeading } from '../ui/TextReveal';

const KIND_ICON: Record<TimelineEntry['kind'], React.ElementType> = {
  Education: GraduationCap,
  Experience: Briefcase,
  Training: BookOpen,
};

export const JourneyTimeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 68%'],
  });

  const spineScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="journey" className="relative py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="04 / Experience & Academic Trajectory"
          title={
            <>
              From Ahmedabad to{' '}
              <span className="font-serif italic font-normal text-accent-gradient">
                Paderborn.
              </span>
            </>
          }
          description="Three years mentoring 100+ developers, a 9.11/10 Computer Engineering degree, and now pursuing M.Sc. Computer Science in Germany."
        />

        {/* Scroll-Driven Vertical Spine Container */}
        <div ref={containerRef} className="relative max-w-5xl mx-auto">
          {/* Background Static Rail */}
          <div
            className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-white/[0.09]"
            aria-hidden="true"
          />

          {/* Self-Drawing Luminous Scroll Beam */}
          <motion.div
            style={{
              scaleY: spineScale,
              background:
                'linear-gradient(180deg, rgb(var(--accent-rgb)) 0%, rgb(var(--accent-secondary-rgb)) 75%, rgb(var(--accent-tertiary-rgb)) 100%)',
              boxShadow: '0 0 18px rgb(var(--accent-rgb) / 0.7)',
            }}
            className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] origin-top rounded-full"
            aria-hidden="true"
          />

          <div className="space-y-10 sm:space-y-14">
            {TIMELINE_ENTRIES.map((entry, idx) => {
              const Icon = KIND_ICON[entry.kind];
              const isLeft = idx % 2 === 0;

              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-start"
                >
                  {/* Luminous Node anchored on Spine */}
                  <div
                    className="absolute left-4 md:left-1/2 -translate-x-1/2 top-6 z-20 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <div className="w-3.5 h-3.5 rounded-full bg-[#05060a] border-2 border-accent shadow-[0_0_16px_rgb(var(--accent-rgb)/0.9)]" />
                  </div>

                  {/* Opposite Editorial Period Anchor on Desktop */}
                  <div
                    className={`hidden md:flex flex-col justify-center pt-5 ${
                      isLeft
                        ? 'md:col-start-2 md:row-start-1 md:items-start md:pl-4'
                        : 'md:col-start-1 md:row-start-1 md:items-end md:pr-4'
                    }`}
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
                      {entry.kind}
                    </span>
                    <span className="font-display text-2xl font-bold text-white/25 tracking-tight mt-1">
                      {entry.period}
                    </span>
                  </div>

                  {/* Card Placement: Alternates Left/Right on desktop, always indented right on mobile */}
                  <div
                    className={`pl-12 md:pl-0 md:row-start-1 ${
                      isLeft ? 'md:col-start-1 md:pr-2' : 'md:col-start-2 md:pl-2'
                    }`}
                  >
                    <SpotlightCard className="p-6 sm:p-7 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent">
                          <Icon className="w-3.5 h-3.5" />
                          <span>{entry.period}</span>
                        </span>
                        {entry.badge && (
                          <span className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.1] font-mono text-[10px] text-zinc-200">
                            {entry.badge}
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                          {entry.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-zinc-400 mt-1">
                          <span className="text-zinc-200 font-medium">{entry.organization}</span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-accent" />
                            {entry.location}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-zinc-300/90 leading-relaxed">
                        {entry.summary}
                      </p>

                      <ul className="space-y-1.5 pt-2 border-t border-white/[0.07]">
                        {entry.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-xs text-zinc-400 leading-relaxed"
                          >
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-accent shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </SpotlightCard>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
