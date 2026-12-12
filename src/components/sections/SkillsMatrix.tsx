import React, { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { Bot, Cloud, Code2, Cpu, Database, Layout } from 'lucide-react';
import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO, SKILL_DOMAINS } from '../../data/portfolioData';
import { SpotlightCard } from '../ui/SpotlightCard';
import { SectionHeading } from '../ui/TextReveal';

const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

interface VelocityMarqueeProps {
  items: string[];
  baseVelocity?: number;
}

const VelocityMarquee: React.FC<VelocityMarqueeProps> = ({ items, baseVelocity = -2.6 }) => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], {
    clamp: false,
  });

  const directionFactor = useRef<number>(baseVelocity >= 0 ? 1 : -1);

  useAnimationFrame((_, delta) => {
    const safeDelta = Math.min(delta, 50);
    let moveBy = directionFactor.current * Math.abs(baseVelocity) * (safeDelta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) {
      directionFactor.current = baseVelocity >= 0 ? -1 : 1;
    } else if (vf > 0) {
      directionFactor.current = baseVelocity >= 0 ? 1 : -1;
    }
    moveBy += directionFactor.current * Math.abs(moveBy) * Math.min(Math.abs(vf), 4.5);
    baseX.set(baseX.get() + moveBy);
  });

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  return (
    <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <motion.div style={{ x }} className="flex w-max gap-3">
        {[...items, ...items].map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex items-center gap-3 px-4 py-2.5 rounded-full glass-panel whitespace-nowrap"
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: 'rgb(var(--accent-rgb))' }}
            />
            <span className="font-mono text-xs sm:text-sm text-zinc-200 tracking-tight">
              {label}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const DOMAIN_ICONS: Record<string, React.ElementType> = {
  languages: Code2,
  frontend: Layout,
  backend: Database,
  cloud: Cloud,
  ai: Bot,
};

export const SkillsMatrix: React.FC = () => {
  return (
    <section id="skills" className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="03 / Technical Stack & Architecture"
          title={
            <>
              Full-stack fluency.{' '}
              <span className="font-serif italic font-normal text-accent-gradient">
                Edge to algorithm.
              </span>
            </>
          }
          description="From C++ algorithmic optimization and MERN/Next.js product engineering to Cloudflare edge workers and daily AI coding agents."
        />
      </div>

      {/* Scroll-Velocity-Reactive Dual-Row Kinetic Marquee */}
      <div className="mb-14 sm:mb-20 space-y-3">
        <VelocityMarquee items={MARQUEE_ROW_ONE} baseVelocity={-2.2} />
        <VelocityMarquee items={MARQUEE_ROW_TWO} baseVelocity={2.2} />
      </div>

      {/* 5-Domain Spotlight Architecture Matrix */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
        {SKILL_DOMAINS.map((domain, idx) => {
          const Icon = DOMAIN_ICONS[domain.id] || Cpu;
          // Top row: 3 cards (2 cols each); Bottom row: 2 wide cards (3 cols each)
          const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
          return (
            <motion.div
              key={domain.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className={spanClass}
            >
              <SpotlightCard className="p-6 sm:p-7 h-full flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      {domain.eyebrow}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.09] flex items-center justify-center text-accent">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {domain.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {domain.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-white/[0.07]">
                  {domain.items.map((skill) => (
                    <span
                      key={skill.name}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                        skill.featured
                          ? 'bg-accent/10 border-accent/30 text-white'
                          : 'bg-white/[0.03] border-white/[0.07] text-zinc-300 hover:border-white/20'
                      }`}
                    >
                      <span>{skill.name}</span>
                      {skill.note && (
                        <span className="font-mono text-[9px] uppercase tracking-wider text-accent">
                          · {skill.note}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
