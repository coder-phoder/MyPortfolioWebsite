import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { usePortfolioUI } from '../../context/portfolioUI';
import { HERO_METRICS, PERSONAL_INFO } from '../../data/portfolioData';
import { MagneticButton } from '../ui/MagneticButton';
import { smoothScrollTo } from '../../utils/scroll';
import { SpotlightCard } from '../ui/SpotlightCard';
import { TextReveal } from '../ui/TextReveal';

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { copyToClipboard, setCommandOpen } = usePortfolioUI();
  const [copied, setCopied] = React.useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -45]);

  const handleCopyEmail = async () => {
    await copyToClipboard(PERSONAL_INFO.email, 'Email');
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between pt-28 sm:pt-32 pb-10 px-4 sm:px-6 overflow-hidden"
    >
      {/* Main Hero Grid */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="max-w-7xl w-full mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center"
      >
        {/* Left Editorial Column (7 cols) */}
        <div className="lg:col-span-7 space-y-7">
          {/* Live Availability Pill */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.55 }}
            className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel border border-white/[0.12]"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] sm:text-xs text-zinc-200 tracking-wide">
              Open for <span className="text-white font-semibold">Werkstudent / Developer</span> Roles
            </span>
            <span className="hidden sm:inline text-zinc-600">•</span>
            <span className="hidden sm:inline font-mono text-[11px] text-accent">
              Paderborn, DE · Immediate
            </span>
          </motion.div>

          {/* Monumental Kinetic Headline */}
          <h1 className="font-display text-[2.65rem] sm:text-6xl xl:text-[4.75rem] font-extrabold tracking-[-0.035em] leading-[0.98] text-white">
            <TextReveal immediate delay={0.62}>
              Engineering{' '}
              <span className="font-serif italic font-normal text-accent-gradient tracking-normal">
                live platforms
              </span>
            </TextReveal>
            <TextReveal immediate delay={0.72}>
              &amp; resilient full-stack
            </TextReveal>
            <TextReveal immediate delay={0.82}>
              systems at{' '}
              <span className="text-shimmer animate-shimmer">speed.</span>
            </TextReveal>
          </h1>

          {/* Refined Value Proposition */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.92, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg text-zinc-300/90 max-w-2xl leading-relaxed"
          >
            I’m <span className="text-white font-semibold">Krish Parikh</span> — Full-Stack Developer{' '}
            <span className="text-zinc-200">(MERN, Next.js, Cloudflare)</span> and{' '}
            <span className="text-zinc-200">M.Sc. Computer Science</span> student at{' '}
            <span className="text-white">Paderborn University</span>. Builder of{' '}
            <span className="text-accent">GetSubMate</span>,{' '}
            <span className="text-accent">Projectly</span>, and{' '}
            <span className="text-accent">Jack Technologies</span> — combining algorithmic precision with AI-native engineering.
          </motion.p>

          {/* Magnetic CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <MagneticButton
              onClick={() => smoothScrollTo('#projects')}
              cursorLabel="WORK"
              className="group relative isolate overflow-hidden px-6 py-3.5 rounded-full font-semibold text-sm text-[#05060a] transition-all hover:brightness-110 shadow-[0_0_32px_-8px_rgb(var(--accent-rgb)/0.75)]"
              ariaLabel="Explore selected work"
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
                Explore Selected Work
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
              href={PERSONAL_INFO.cvGerman}
              target="_blank"
              rel="noopener noreferrer"
              cursorLabel="CV DE"
              className="px-5 py-3.5 rounded-full glass-panel hover:border-white/25 text-sm font-medium text-zinc-200 hover:text-white gap-2"
            >
              <Download className="w-4 h-4 text-accent-secondary" />
              <span>Lebenslauf (DE)</span>
            </MagneticButton>

            <div className="flex items-center gap-2 ml-0 sm:ml-1">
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
            </div>
          </motion.div>

          {/* Subtle Command Palette Discovery Hint */}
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
              <span>to jump anywhere or shift shader atmosphere</span>
            </button>
          </motion.div>
        </div>

        {/* Right Architectural Profile & Live Telemetry Dossier (5 cols) */}
        <motion.div
          style={{ y: cardY }}
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <SpotlightCard className="p-5 sm:p-6">
            {/* Top Bar */}
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-accent" />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                  engineer.dossier
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 font-mono text-[10px] text-emerald-300">
                20 h/wk PERMIT
              </span>
            </div>

            {/* Portrait + Identity Header */}
            <div className="flex items-center gap-4 sm:gap-5 mb-5">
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
                <div className="text-xs sm:text-sm text-zinc-300">
                  M.Sc. Computer Science
                </div>
                <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span className="truncate">Paderborn University, Germany</span>
                </div>
                <div className="font-mono text-[10px] text-zinc-500">
                  51.7189° N, 8.7575° E · Start Immediately
                </div>
              </div>
            </div>

            {/* Live Capability Telemetry */}
            <div className="space-y-2.5 mb-5">
              <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <span className="font-mono text-[11px] text-zinc-400">Primary Stack</span>
                <span className="text-xs font-medium text-white">MERN · Next.js · TypeScript</span>
              </div>
              <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <span className="font-mono text-[11px] text-zinc-400">Edge &amp; Cloud</span>
                <span className="text-xs font-medium text-white">Cloudflare Workers · Render</span>
              </div>
              <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <span className="font-mono text-[11px] text-zinc-400">AI Workflow</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent">
                  <Sparkles className="w-3 h-3" />
                  Claude Code · Codex · Antigravity
                </span>
              </div>
            </div>

            {/* Direct One-Click Email Copy Strip */}
            <button
              onClick={handleCopyEmail}
              data-cursor="COPY"
              className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.1] transition-colors group"
            >
              <span className="font-mono text-xs text-zinc-200 truncate">
                {PERSONAL_INFO.email}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-accent shrink-0">
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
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

      {/* Bottom Proof Metrics Telemetry Strip + Scroll Indicator */}
      <div className="max-w-7xl w-full mx-auto mt-14 lg:mt-10 pt-6 border-t border-white/[0.08]">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 items-center">
          {HERO_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.05 + idx * 0.08 }}
              className="space-y-1"
            >
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white tabular-nums">
                {metric.value}
                <span className="text-accent">{metric.suffix}</span>
              </div>
              <div className="text-xs sm:text-sm font-medium text-zinc-200">{metric.label}</div>
              <div className="font-mono text-[10px] text-zinc-500">{metric.detail}</div>
            </motion.div>
          ))}

          {/* Scroll Down Cue */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.35 }}
            className="hidden lg:flex justify-end"
          >
            <button
              onClick={() => smoothScrollTo('#about')}
              data-cursor="SCROLL"
              className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-full glass-panel hover:border-white/20 text-xs font-mono uppercase tracking-[0.18em] text-zinc-400 hover:text-white transition-colors"
            >
              <span>Scroll</span>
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
