import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  Cpu,
  Globe2,
  GraduationCap,
  Music,
  ShieldCheck,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import { LANGUAGES_SPOKEN, PERSONAL_INFO } from '../../data/portfolioData';
import { SpotlightCard } from '../ui/SpotlightCard';
import { SectionHeading } from '../ui/TextReveal';

const CHESS_KNIGHT_MOVES: [number, number][] = [
  [1, 1],
  [2, 3],
  [0, 2],
  [2, 1],
  [3, 3],
  [1, 2],
];

export const AboutBento: React.FC = () => {
  const [knightStep, setKnightStep] = useState(0);
  const [activeAgent, setActiveAgent] = useState<'claude' | 'codex' | 'antigravity'>('claude');

  const [knightRow, knightCol] = CHESS_KNIGHT_MOVES[knightStep];

  const agentLogs = {
    claude: {
      title: 'Claude Code · Hourly Driver',
      command: '$ claude "architect edge-cached sublet expiry worker"',
      lines: [
        '→ Analyzed Next.js route graph & Cloudflare KV schema',
        '→ Generated atomic 30-day TTL cron + email verification',
        '✓ 0 type errors · latency p95: 38ms',
      ],
    },
    codex: {
      title: 'OpenAI Codex · Parallel Refactors',
      command: '$ codex "harden Razorpay HMAC webhook signature check"',
      lines: [
        '→ Audited payment verification & replay protection',
        '→ Added idempotent order unlock + test assertions',
        '✓ All webhook edge cases verified',
      ],
    },
    antigravity: {
      title: 'Google Antigravity · Full-Stack Agent',
      command: '$ agy "ship interactive UI + WebGL shader architecture"',
      lines: [
        '→ Engineered GLSL domain-warped fluid background',
        '→ Synchronized Lenis inertia + Framer Motion springs',
        '✓ 60fps locked · WCAG contrast validated',
      ],
    },
  };

  return (
    <section id="about" className="relative py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="01 / Identity & Engineering Philosophy"
          title={
            <>
              Ship fast. Never crash.{' '}
              <span className="font-serif italic font-normal text-accent-gradient">
                Obsess over craft.
              </span>
            </>
          }
          description="Combining computer science rigor, competitive-programming discipline, and daily AI-native orchestration to take ideas from blank repository to live production platforms."
        />

        {/* 12-Column Asymmetric Spotlight Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Card 1: Core Story & Engineering Ethos (7 cols) */}
          <SpotlightCard
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-accent">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Paderborn University · M.Sc. Computer Science</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                Software that solves real problems — built with zero lag, clean architecture, and real users in mind.
              </h3>

              <p className="text-sm sm:text-base text-zinc-300/90 leading-relaxed">
                {PERSONAL_INFO.bioExtended}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/[0.08]">
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Teaching Impact
                </div>
                <div className="text-lg font-display font-bold text-white mt-1">100+ Students</div>
                <div className="text-xs text-zinc-400">3 yrs · 51h video courses</div>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Velocity Trait
                </div>
                <div className="text-lg font-display font-bold text-white mt-1">Hyperfocus</div>
                <div className="text-xs text-zinc-400">Rapid stack adoption</div>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Availability
                </div>
                <div className="text-lg font-display font-bold text-emerald-300 mt-1">Immediate</div>
                <div className="text-xs text-zinc-400">Werkstudent · 20h/wk</div>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2: Interactive AI-Native 10x Workflow (5 cols) */}
          <SpotlightCard
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-5"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-accent">
                  <Bot className="w-4 h-4" />
                  AI-Native Multiplier
                </span>
                <span className="font-mono text-[10px] text-zinc-500">DAILY WORKFLOW</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-2">
                Orchestrating Frontier Coding Agents
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Daily power-user of Claude Code, OpenAI Codex &amp; Google Antigravity — combining crisp prompt engineering, plugins, and strict manual review to deliver production software at 10× velocity.
              </p>
            </div>

            {/* Interactive Agent Switcher Terminal */}
            <div className="rounded-xl bg-[#04060b]/90 border border-white/[0.09] overflow-hidden">
              <div className="flex items-center justify-between px-3 py-2 border-b border-white/[0.07] bg-white/[0.02]">
                <div className="flex items-center gap-1.5">
                  {(['claude', 'codex', 'antigravity'] as const).map((key) => (
                    <button
                      key={key}
                      onClick={() => setActiveAgent(key)}
                      className={`px-2.5 py-1 rounded-md font-mono text-[10px] uppercase tracking-wider transition-all ${
                        activeAgent === key
                          ? 'bg-accent/20 text-accent border border-accent/40'
                          : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                      }`}
                    >
                      {key}
                    </button>
                  ))}
                </div>
                <Sparkles className="w-3.5 h-3.5 text-accent" />
              </div>

              <div className="p-3.5 font-mono text-[11px] space-y-2 min-h-[126px]">
                <div className="text-zinc-500">{agentLogs[activeAgent].title}</div>
                <div className="text-white truncate">{agentLogs[activeAgent].command}</div>
                <div className="space-y-1 pt-1">
                  {agentLogs[activeAgent].lines.map((line) => (
                    <div
                      key={line}
                      className={
                        line.startsWith('✓') ? 'text-emerald-400' : 'text-zinc-400'
                      }
                    >
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 3: Competitive Programming & Algorithmic Depth (5 cols) */}
          <SpotlightCard
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-5"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-accent">
                  <Trophy className="w-4 h-4" />
                  Algorithmic Precision
                </span>
                <span className="font-mono text-[10px] text-emerald-400">O(log n) MINDSET</span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-2">
                Rank #1 Nationally · Global 939
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Regular competitor across LeetCode, CodeChef, Codeforces, AtCoder &amp; Coding Ninjas. Solved both <span className="text-zinc-200">Love Babbar’s DSA Sheet</span> and <span className="text-zinc-200">Striver’s A2Z DSA Sheet</span> completely twice each.
              </p>
            </div>

            {/* Minimal Animated Big-O Curve Visualization */}
            <div className="relative rounded-xl bg-white/[0.025] border border-white/[0.07] p-4 overflow-hidden">
              <svg viewBox="0 0 320 96" className="w-full h-24 overflow-visible" aria-hidden="true">
                <defs>
                  <linearGradient id="algoGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="var(--accent)" />
                    <stop offset="100%" stopColor="var(--accent-secondary)" />
                  </linearGradient>
                </defs>
                {/* Grid lines */}
                <line x1="0" y1="84" x2="320" y2="84" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                <line x1="0" y1="48" x2="320" y2="48" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 4" />
                {/* O(n^2) brute force */}
                <path
                  d="M 8 82 Q 115 76 195 10"
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <text x="198" y="16" fill="rgba(255,255,255,0.35)" fontSize="9" fontFamily="JetBrains Mono">
                  O(n²)
                </text>
                {/* O(log n) optimal animated path */}
                <motion.path
                  d="M 8 82 C 55 56, 130 52, 308 46"
                  fill="none"
                  stroke="url(#algoGrad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
                />
                <text x="262" y="38" fill="var(--accent)" fontSize="10" fontFamily="JetBrains Mono">
                  O(log n)
                </text>
              </svg>

              <div className="flex flex-wrap gap-2 mt-2">
                {['CodeChef #1 Nat.', 'LeetCode Global 939', 'Babbar ×2', 'Striver A2Z ×2'].map(
                  (pill) => (
                    <span
                      key={pill}
                      className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.07] font-mono text-[10px] text-zinc-300"
                    >
                      {pill}
                    </span>
                  )
                )}
              </div>
            </div>
          </SpotlightCard>

          {/* Card 4: Languages & Germany Work Readiness (4 cols) */}
          <SpotlightCard
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-4 p-6 sm:p-7 flex flex-col justify-between gap-5"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-accent">
                  <Globe2 className="w-4 h-4" />
                  Languages &amp; Permit
                </span>
              </div>

              <div className="space-y-3.5 mt-4">
                {LANGUAGES_SPOKEN.map((lang, idx) => (
                  <div key={lang.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-white">{lang.name}</span>
                      <span className="font-mono text-[10px] text-zinc-400">{lang.level}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.12 + idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full"
                        style={{
                          background:
                            'linear-gradient(90deg, rgb(var(--accent-rgb)), rgb(var(--accent-secondary-rgb)))',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-500/[0.07] border border-emerald-400/20 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div className="text-xs text-zinc-300 leading-relaxed">
                <span className="text-emerald-300 font-semibold">Valid DE Work Permit:</span> Up to{' '}
                <span className="text-white">20 h/week</span> during lectures &amp; full-time during semester breaks.
              </div>
            </div>
          </SpotlightCard>

          {/* Card 5: Beyond the Keyboard — Interactive 2000-Elo Chess, Piano & IoT (3 cols) */}
          <SpotlightCard
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-3 p-6 flex flex-col justify-between gap-4"
          >
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-accent mb-3">
                <Zap className="w-3.5 h-3.5" />
                Off-Clock
              </span>

              {/* Mini Interactive 4x4 Chess Knight Board */}
              <div
                onClick={() => setKnightStep((s) => (s + 1) % CHESS_KNIGHT_MOVES.length)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setKnightStep((s) => (s + 1) % CHESS_KNIGHT_MOVES.length);
                  }
                }}
                data-cursor="MOVE ♞"
                className="cursor-pointer rounded-xl p-2.5 bg-white/[0.03] border border-white/[0.08] hover:border-accent/40 transition-colors"
                title="Click to jump the Knight"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-white">Chess.com</span>
                  <span className="font-mono text-[11px] text-accent font-semibold">2000 ELO</span>
                </div>
                <div className="grid grid-cols-4 gap-1 aspect-square max-w-[140px] mx-auto">
                  {Array.from({ length: 16 }).map((_, idx) => {
                    const r = Math.floor(idx / 4);
                    const c = idx % 4;
                    const dark = (r + c) % 2 === 1;
                    const hasKnight = r === knightRow && c === knightCol;
                    return (
                      <div
                        key={idx}
                        className={`relative rounded flex items-center justify-center text-sm select-none transition-colors ${
                          dark ? 'bg-white/[0.09]' : 'bg-white/[0.025]'
                        } ${hasKnight ? 'ring-1 ring-accent bg-accent/20' : ''}`}
                      >
                        {hasKnight && (
                          <motion.span
                            layoutId="chess-knight"
                            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                            className="text-white drop-shadow-[0_0_8px_rgb(var(--accent-rgb)/0.9)]"
                          >
                            ♞
                          </motion.span>
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="text-center font-mono text-[9px] text-zinc-500 mt-1.5">
                  tap board to jump ♞
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/[0.07]">
              <div className="flex items-center gap-2.5 text-xs text-zinc-300">
                <Music className="w-3.5 h-3.5 text-accent shrink-0" />
                <span>Piano · 2 years practice</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-zinc-300">
                <Cpu className="w-3.5 h-3.5 text-accent-secondary shrink-0" />
                <span>IoT · Arduino Uno &amp; NodeMCU</span>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
