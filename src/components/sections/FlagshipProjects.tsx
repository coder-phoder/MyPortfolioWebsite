import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { FLAGSHIP_PROJECTS, LAB_PROJECTS } from '../../data/portfolioData';
import { FlagshipProject, LabCategory } from '../../types/portfolio';
import { MagneticButton } from '../ui/MagneticButton';
import { SpotlightCard } from '../ui/SpotlightCard';
import { SectionHeading } from '../ui/TextReveal';
import { FlagshipInteractivePreview } from './ProjectPreviews';

const LAB_CATEGORIES: LabCategory[] = ['All', 'Daily Expo Apps', 'Full-Stack Archive', 'Hackathons'];

export const FlagshipProjects: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState<FlagshipProject | null>(null);
  const [labFilter, setLabFilter] = useState<LabCategory>('All');

  const filteredLabs =
    labFilter === 'All'
      ? LAB_PROJECTS
      : LAB_PROJECTS.filter((project) => project.category === labFilter);

  return (
    <section id="projects" className="relative py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="02 / Selected Production Systems"
          title={
            <>
              Built for real users.{' '}
              <span className="font-serif italic font-normal text-accent-gradient">
                Deployed live.
              </span>
            </>
          }
          description="Try the interactive previews inside each flagship platform below — or inspect the underlying system architecture and visit the live production URLs."
        />

        {/* Flagship Scroll-Choreographed Case Studies */}
        <div className="space-y-8 sm:space-y-10">
          {FLAGSHIP_PROJECTS.map((project, index) => {
            const reversed = index % 2 === 1;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className="p-5 sm:p-8 lg:p-10">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    {/* Case Study Narrative Column */}
                    <div
                      className={`lg:col-span-6 space-y-5 ${
                        reversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs font-semibold text-accent">
                          {project.index}
                        </span>
                        <span className="h-px w-6 bg-white/15" />
                        <span className="font-mono text-[11px] text-zinc-400">
                          {project.period}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-accent/10 border border-accent/25 font-mono text-[10px] text-accent tracking-wider">
                          {project.status}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
                          {project.title}
                        </h3>
                        <p className="text-sm sm:text-base text-accent/90 font-medium mt-1">
                          {project.subtitle}
                        </p>
                      </div>

                      <p className="text-sm sm:text-base text-zinc-300/90 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Key Metrics Row */}
                      <div className="grid grid-cols-3 gap-2.5">
                        {project.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.07]"
                          >
                            <div className="font-mono text-[10px] text-zinc-500 uppercase truncate">
                              {m.label}
                            </div>
                            <div className="text-xs sm:text-sm font-semibold text-white mt-0.5 truncate">
                              {m.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Bullet Highlights */}
                      <ul className="space-y-2">
                        {project.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300"
                          >
                            <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Stack Pills */}
                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.09] font-mono text-[11px] text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        {project.liveUrl && (
                          <MagneticButton
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            cursorLabel="LIVE ↗"
                            className="relative isolate overflow-hidden px-5 py-2.5 rounded-full text-xs font-semibold text-[#05060a] gap-1.5 hover:brightness-110"
                            ariaLabel={`Open ${project.title} live site`}
                          >
                            <span
                              className="absolute inset-0 z-0"
                              style={{
                                background:
                                  'linear-gradient(120deg, #ffffff 0%, rgb(var(--accent-rgb)) 100%)',
                              }}
                            />
                            <span className="relative z-10 inline-flex items-center gap-1.5">
                              <span>{project.liveLabel || 'Visit Live'}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </span>
                          </MagneticButton>
                        )}

                        <MagneticButton
                          onClick={() => setSelectedCase(project)}
                          cursorLabel="SPECS"
                          className="px-4 py-2.5 rounded-full glass-panel hover:border-white/25 text-xs font-medium text-white gap-1.5"
                        >
                          <Layers className="w-3.5 h-3.5 text-accent" />
                          <span>Inspect Architecture</span>
                        </MagneticButton>

                        {project.githubUrl && (
                          <MagneticButton
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            cursorLabel="CODE"
                            ariaLabel={`${project.title} GitHub`}
                            className="w-10 h-10 rounded-full glass-panel hover:border-white/25 text-zinc-300 hover:text-white"
                          >
                            <Github className="w-4 h-4" />
                          </MagneticButton>
                        )}
                      </div>
                    </div>

                    {/* Interactive Live Preview Stage */}
                    <div
                      className={`lg:col-span-6 ${
                        reversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="relative">
                        <div
                          className="absolute -inset-3 rounded-2xl blur-2xl opacity-25 pointer-events-none"
                          style={{
                            background:
                              'radial-gradient(circle at 50% 40%, rgb(var(--accent-rgb)), transparent 70%)',
                          }}
                        />
                        <div className="relative min-h-[300px] sm:min-h-[330px]">
                          <FlagshipInteractivePreview kind={project.previewKind} />
                        </div>
                        <div className="mt-2.5 flex items-center justify-between px-1 font-mono text-[10px] text-zinc-500">
                          <span className="inline-flex items-center gap-1.5">
                            <Sparkles className="w-3 h-3 text-accent" />
                            Interactive mini-preview · click controls above
                          </span>
                          <span>{project.role}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Labs, Daily Expo Apps & Full-Stack Archive */}
        <div className="mt-20 sm:mt-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-2">
                Labs &amp; Complete Shipped Archive
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
                Daily Expo Apps, Hackathons &amp; Classics
              </h3>
            </div>

            {/* Category Filter Pills with Framer Motion layoutId */}
            <div className="flex flex-wrap gap-1.5 p-1.5 rounded-full glass-panel w-fit">
              {LAB_CATEGORIES.map((category) => {
                const active = labFilter === category;
                return (
                  <button
                    key={category}
                    onClick={() => setLabFilter(category)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="lab-filter-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-white/[0.11] border border-white/[0.15]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {filteredLabs.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SpotlightCard className="p-5 sm:p-6 h-full flex flex-col justify-between gap-5">
                    <div className="space-y-3.5">
                      {item.image && (
                        <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-white/[0.08] bg-obsidian-950">
                          <img
                            src={item.image}
                            alt={`${item.title} preview`}
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#05060a]/80 via-transparent to-transparent" />
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                          {item.category}
                        </span>
                        {item.badge && (
                          <span className="px-2.5 py-0.5 rounded-full bg-accent/10 border border-accent/25 font-mono text-[10px] text-accent">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      <h4 className="font-display text-xl font-bold text-white group-hover:text-accent transition-colors">
                        {item.title}
                      </h4>

                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.07] font-mono text-[10px] text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-4 pt-3 border-t border-white/[0.07] text-xs">
                        {item.githubUrl && (
                          <a
                            href={item.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="CODE"
                            className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>Source</span>
                          </a>
                        )}
                        {item.liveUrl && (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="LIVE ↗"
                            className="inline-flex items-center gap-1.5 text-accent hover:underline"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Engineering Architecture Case Study Modal */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[105] flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedCase(null)}
          >
            <div className="absolute inset-0 bg-black/75 backdrop-blur-md" />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedCase.title} architecture`}
              data-lenis-prevent
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl glass-panel-strong p-6 sm:p-8 space-y-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <div className="font-mono text-xs text-accent uppercase tracking-widest">
                    Architecture Breakdown · {selectedCase.index}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                    {selectedCase.title}
                  </h3>
                  <p className="text-sm text-zinc-400 mt-1">{selectedCase.tagline}</p>
                </div>
                <button
                  onClick={() => setSelectedCase(null)}
                  className="p-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-zinc-300 hover:text-white transition-colors"
                  aria-label="Close architecture modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] space-y-2">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-rose-300">
                    The Challenge
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {selectedCase.architecture.challenge}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] space-y-2">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                    The Engineering Solution
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {selectedCase.architecture.solution}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  Key System Decisions
                </div>
                <div className="space-y-2">
                  {selectedCase.architecture.engineeringNotes.map((note) => (
                    <div
                      key={note}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.025] border border-white/[0.06] text-sm text-zinc-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.08]">
                <div className="flex flex-wrap gap-1.5">
                  {selectedCase.stack.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] font-mono text-[10px] text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {selectedCase.liveUrl && (
                  <a
                    href={selectedCase.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-[#05060a]"
                    style={{
                      background:
                        'linear-gradient(120deg, #ffffff 0%, rgb(var(--accent-rgb)) 100%)',
                    }}
                  >
                    <span>Launch Live</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
