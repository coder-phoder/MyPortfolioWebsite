import React from 'react';
import { motion } from 'framer-motion';
import { Award, Medal, PlayCircle, Sparkles, Trophy, Youtube } from 'lucide-react';
import { ACHIEVEMENTS, CREATOR_CHANNELS } from '../../data/portfolioData';
import { SpotlightCard } from '../ui/SpotlightCard';
import { SectionHeading } from '../ui/TextReveal';

export const AchievementsCreator: React.FC = () => {
  return (
    <section id="achievements" className="relative py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="05 / Honors, Hackathons & Teaching Impact"
          title={
            <>
              Proven under{' '}
              <span className="font-serif italic font-normal text-accent-gradient">
                competition
              </span>{' '}
              &amp; community.
            </>
          }
          description="National hackathon trophies, #1 competitive programming placements, and over 150 recorded engineering lectures helping students master CS."
        />

        {/* Trophy & Honors Wall */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard
                className={`p-6 h-full flex flex-col justify-between gap-4 ${
                  item.highlight ? 'border-accent/25' : ''
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent/10 border border-accent/25 font-mono text-[10px] font-semibold text-accent uppercase tracking-wider">
                      {item.highlight ? (
                        <Trophy className="w-3 h-3" />
                      ) : (
                        <Medal className="w-3 h-3" />
                      )}
                      {item.rank}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">{item.year}</span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                    {item.title}
                  </h3>

                  <div className="font-mono text-[11px] text-zinc-400">{item.organization}</div>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {item.detail}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between font-mono text-[10px] text-zinc-500">
                  <span>VERIFIED MILESTONE</span>
                  <Award className="w-3.5 h-3.5 text-accent/70" />
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Educator & YouTube Creator Panel */}
        <SpotlightCard
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="p-6 sm:p-9"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-7 mb-7 border-b border-white/[0.08]">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent mb-2">
                <Youtube className="w-4 h-4" />
                <span>Teaching &amp; Content Creation</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Explaining complex CS clearly — at scale.
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-xs text-zinc-300 w-fit">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <span>51h Courses + 100-Lecture C Series</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CREATOR_CHANNELS.map((channel) => (
              <div
                key={channel.handle}
                className="p-5 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:border-white/[0.15] transition-colors space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-accent">
                    {channel.handle}
                  </span>
                  <PlayCircle className="w-4 h-4 text-zinc-500" />
                </div>
                <div className="font-display text-lg font-bold text-white">{channel.title}</div>
                <div className="font-mono text-[11px] text-emerald-300/90">{channel.metric}</div>
                <p className="text-xs text-zinc-400 leading-relaxed">{channel.description}</p>
              </div>
            ))}
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
};
