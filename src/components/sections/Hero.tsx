import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Copy,
  Download,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { usePortfolioUI } from '../../context/portfolioUI';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { MagneticButton } from '../ui/MagneticButton';
import { smoothScrollTo } from '../../utils/scroll';
import { SpotlightCard } from '../ui/SpotlightCard';
import { TextReveal } from '../ui/TextReveal';
import { Constellation } from './Constellation';
import { Counter } from '../ui/Counter';

const HERO_METRICS = [
  { value: 3, label: 'Live Web Platforms', detail: 'Production · Cloudflare & Render', decimals: 0 },
  { value: 100, label: 'Peak Daily Users', detail: 'Real users & 50+ daily students', decimals: 0, suffix: '+' },
  { value: 1, label: 'National DSA Rank', detail: 'CodeChef Monday Munch', decimals: 0, suffix: '#' },
  { value: 9.11, label: 'B.E. Comp. Eng. CGPA', detail: 'Now M.Sc. CS @ Paderborn', decimals: 2 },
];

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { copyToClipboard, setCommandOpen } = usePortfolioUI();
  const [copied, setCopied] = React.useState(false);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const handleCopyEmail = async () => {
    await copyToClipboard(PERSONAL_INFO.email, 'Email');
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between pt-28 sm:pt-32 pb-12 px-4 sm:px-6 overflow-hidden"
    >
      {/* Zero-dep mouse-reactive constellation behind the story */}
      <Constellation className="" />

      {/* Story headline column */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="max-w-7xl w-full mx-auto z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center"
      >
        <div className="lg:col-span-7 space-y-8">
          {/* Latitude marker */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel border border-white/[0.12]"
          >
            <span className="journey-dot h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_rgb(var(--accent-rgb)/0.9)]" />
            <span className="font-mono text-[11px] sm:text-xs text-zinc-200 tracking-wide">
              23.03° N → 51.72° N
            </span>
          </motion.div>

          <h1 className="font-display text-[2.65rem] sm:text-6xl xl:text-[4.75rem] font-extrabold tracking-[-0.035em] leading-[0.98] text-white">
            <TextReveal immediate delay={0.55}>
              Engineering{' '}
              <span className="font-serif italic font-normal text-accent-gradient tracking-normal">
                live platforms
              </span>
            </TextReveal>
            <TextReveal immediate delay={0.68}>
              across{' '}
              <span className="font-serif italic font-normal text-accent-gradient tracking-normal">
                28 degrees of latitude
              </span>
            </TextReveal>
            <TextReveal immediate delay={0.81}>
              &amp; resilient full-stack systems at{' '}
              <span className="text-shimmer animate-shimmer">speed.</span>
            </TextReveal>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg text-zinc-300/90 max-w-2xl leading-relaxed"
          >
            I’m <span className="text-white font-semibold">Krish Parikh</span> — Full-Stack Developer{' '}
            <span className="text-zinc-200">(MERN, Next.js, Cloudflare)</span> and{' '}
            <span className="text-zinc-200">M.Sc. Computer Science</span> at{' '}
            <span className="text-white">Paderborn University</span>. Builder of{' '}
            <span className="text-accent">GetSubMate</span>,{' '}
            <span className="text-accent">Projectly</span>,{' '}
            <span className="text-accent">Jack Technologies</span> — algorithmic precision meets AI-native engineering.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <MagneticButton
              onClick={() => smoothScrollTo('#journey')}
              cursorLabel="JOURNEY"
              className="group relative isolate overflow-hidden px-6 py-3.5 rounded-full font-semibold text-sm text-[#05060a] transition-all hover:brightness-110 shadow-[0_0_32px_-8px_rgb(var(--accent-rgb)/0.75)]"
              ariaLabel="Start the journey"
            >
              <span
                className="absolute inset-0 z-0"
                style={{
                  background:
                    'linear-gradient(120deg, #ffffff 0%, rgb(var(--accent-rgb)) 65%, rgb(var(--accent-secondary-rgb)) 100%)',
                }}
              />
              <span className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-beam" />
              <span className="relative z-10 flex items-center gap-2">
                Trace the Journey
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </MagneticButton>

            <MagneticButton
              href={PERSONAL_INFO.cvEnglish}
              target="_blank"
              rel="noopener noreferrer"
              cursorLabel="CV EN"
              className="px-5 py-3.5 rounded-full glass-panel hover:border-white/25 text-sm font-medium text-white gap-2"
            >
              <Download className="w-4 h-4 text-accent" />
              <span>CV (EN)</span>
            </MagneticButton>

            <MagneticButton
              href={PERSONAL_INFO.githubPrimary}
              target="_blank"
              rel="noopener noreferrer"
              cursorLabel="GITHUB"
              ariaLabel="GitHub Profile"
              className="w-11 h-11 rounded-full glass-panel hover:border-white/25 text-zinc-300 hover:text-white"
            >
              <Github className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              cursorLabel="LINKEDIN"
              ariaLabel="LinkedIn Profile"
              className="w-11 h-11 rounded-full glass-panel hover:border-white/25 text-zinc-300 hover:text-white"
            >
              <Linkedin className="w-4 h-4" />
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.15 }}
            className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 pt-1"
          >
            <button
              onClick={() => setCommandOpen(true)}
              className="inline-flex items-center gap-2 hover:text-zinc-300 transition-colors"
            >
              <span>Quick navigation:</span>
              <kbd className="keycap px-1.5 py-0.5 rounded font-mono text-[10px] text-zinc-200">
                ⌘K
              </kbd>
              <span>to jump anywhere</span>
            </button>
          </motion.div>
        </div>

        {/* Right: live dossier + counters */}
        <motion.div
          style={{ y: cardY }}
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <SpotlightCard className="p-5 sm:p-6">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-accent" />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                  engineer.dossier
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-white/[0.08] border border-white/15 font-mono text-[10px] text-zinc-200">
                20 h/wk PERMIT
              </span>
            </div>

            <div className="flex items-center gap-4 sm:gap-5 mb-6">
              <div className="relative shrink-0">
                <div
                  className="absolute -inset-1 rounded-2xl blur-md opacity-55"
                  style={{
                    background:
                      'linear-gradient(135deg, rgb(var(--accent-rgb)), rgb(var(--accent-secondary-rgb)))',
                  }}
                />
                <div className="relative w-20 h-24 sm:w-24 sm:h-28 rounded-2xl overflow-hidden border border-white/20 bg-obsidian-900">
                  <img
                    src={PERSONAL_INFO.portrait}
                    alt="Krish Parikh portrait"
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                  />
                </div>
              </div>
              <div className="min-w-0 space-y-1.5">
                <div className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Krish Parikh
                </div>
                <div className="text-xs sm:text-sm text-zinc-300">M.Sc. Computer Science</div>
                <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span className="truncate">Paderborn University, Germany</span>
                </div>
                <div className="font-mono text-[10px] text-zinc-500">
                  51.7189° N, 8.7575° E · Start Immediately
                </div>
              </div>
            </div>

            {/* Animated proof counters */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {HERO_METRICS.map((m) => (
                <div key={m.label} className="space-y-0.5">
                  <Counter value={m.value} decimals={m.decimals} />
                  <div className="text-xs font-medium text-zinc-200">{m.suffix ? m.suffix + ' ' : ''}{m.label}</div>
                  <div className="font-mono text-[10px] text-zinc-500">{m.detail}</div>
                </div>
              ))}
            </div>

            <button
              onClick={handleCopyEmail}
              data-cursor="COPY"
              className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.1] transition-colors group"
            >
              <span className="font-mono text-xs text-zinc-200 truncate">{PERSONAL_INFO.email}</span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-accent shrink-0">
                {copied ? (
                  <>
                    <Copy className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
                    <span>Copy</span>
                  </>
                )}
              </span>
            </button>
          </SpotlightCard>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <div className="max-w-7xl w-full mx-auto mt-10 lg:mt-0 pt-6 border-t border-white/[0.08]">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 items-center">
          {HERO_METRICS.map((m) => (
            <motion.div
              key={m.label + 'bottom'}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.05 }}
              className="space-y-1 hidden lg:block"
            >
              <div className="font-display text-xl font-bold tracking-tight text-white tabular-nums">
                {m.value}{m.suffix || ''}
              </div>
              <div className="text-[10px] font-medium text-zinc-200">{m.label}</div>
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.35 }}
            className="hidden lg:flex justify-end"
          >
            <button
              onClick={() => smoothScrollTo('#journey')}
              data-cursor="SCROLL"
              className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-full glass-panel hover:border-white/20 text-xs font-mono uppercase tracking-[0.18em] text-zinc-400 hover:text-white transition-colors"
            >
              <span>Cross to Paderborn</span>
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown className="w-3.5 h-3.5 text-accent" />
              </motion.span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
