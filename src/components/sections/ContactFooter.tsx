import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { usePortfolioUI } from '../../context/portfolioUI';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { MagneticButton } from '../ui/MagneticButton';
import { smoothScrollTo } from '../../utils/scroll';
import { SpotlightCard } from '../ui/SpotlightCard';
import { TextReveal } from '../ui/TextReveal';

const ROLE_TYPES = [
  'Werkstudent (20h/wk)',
  'Part-Time Developer',
  'Full-Time Engineer',
  'Project Collaboration',
];

export const ContactFooter: React.FC = () => {
  const { copyToClipboard } = usePortfolioUI();
  const [selectedRole, setSelectedRole] = useState(ROLE_TYPES[0]);
  const [company, setCompany] = useState('');
  const [note, setNote] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (field: 'email' | 'phone', value: string, label: string) => {
    await copyToClipboard(value, label);
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 1800);
  };

  const handleComposeMail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `${selectedRole} Inquiry${company.trim() ? ` — ${company.trim()}` : ''} | Krish Parikh`
    );
    const body = encodeURIComponent(
      `Hi Krish,\n\nI saw your portfolio and would love to connect regarding a ${selectedRole} opportunity${
        company.trim() ? ` at ${company.trim()}` : ''
      }.\n\n${note.trim() ? `${note.trim()}\n\n` : ''}Best regards,`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer id="contact" className="relative pt-24 sm:pt-32 pb-12 px-4 sm:px-6 overflow-hidden">
      {/* Subtle Top Horizon Line */}
      <div
        className="max-w-7xl mx-auto h-px mb-20 opacity-45"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgb(var(--accent-rgb) / 0.7), transparent)',
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Monumental Editorial CTA Headline */}
        <div className="mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2.5 mb-5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-400">
              06 / Available Immediately in Germany
            </span>
          </div>

          <h2 className="font-display text-4xl sm:text-6xl lg:text-[4.8rem] font-extrabold tracking-[-0.035em] leading-[0.98] text-white max-w-4xl">
            <TextReveal>
              Let’s ship something{' '}
              <span className="font-serif italic font-normal text-accent-gradient">
                remarkable
              </span>
            </TextReveal>
            <TextReveal delay={0.1}>together.</TextReveal>
          </h2>
        </div>

        {/* Main 12-Col Contact & Resume Vault Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
          {/* Left Column: Direct Channels + Dual Resume Vault (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <SpotlightCard className="p-6 space-y-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                Direct Channels
              </div>

              {/* Email Copy Row */}
              <button
                onClick={() => handleCopy('email', PERSONAL_INFO.email, 'Email')}
                data-cursor="COPY"
                className="w-full flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] transition-colors text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/25 flex items-center justify-center text-accent shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase text-zinc-500">Email</div>
                    <div className="text-xs sm:text-sm font-medium text-white truncate">
                      {PERSONAL_INFO.email}
                    </div>
                  </div>
                </div>
                {copiedField === 'email' ? (
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <Copy className="w-4 h-4 text-zinc-400 shrink-0" />
                )}
              </button>

              {/* Phone Copy Row */}
              <button
                onClick={() => handleCopy('phone', PERSONAL_INFO.phone, 'Phone')}
                data-cursor="COPY"
                className="w-full flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] transition-colors text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-accent-secondary/10 border border-accent-secondary/25 flex items-center justify-center text-accent-secondary shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase text-zinc-500">
                      Phone (Germany)
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-white">
                      {PERSONAL_INFO.phone}
                    </div>
                  </div>
                </div>
                {copiedField === 'phone' ? (
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <Copy className="w-4 h-4 text-zinc-400 shrink-0" />
                )}
              </button>

              {/* Location & Permit Row */}
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <div className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-zinc-300 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase text-zinc-500">Location &amp; Permit</div>
                  <div className="text-xs sm:text-sm text-zinc-200">
                    Paderborn, Germany · 20 h/wk Student Work Permit
                  </div>
                </div>
              </div>
            </SpotlightCard>

            {/* Dual-Language Resume Vault (EN + DE) */}
            <SpotlightCard className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  Resume Vault · 2026
                </span>
                <FileText className="w-4 h-4 text-zinc-500" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={PERSONAL_INFO.cvEnglish}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="PDF EN"
                  className="group p-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] hover:border-accent/40 transition-all space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase text-accent">English CV</span>
                    <Download className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-colors" />
                  </div>
                  <div className="text-sm font-semibold text-white">Krish_Parikh_CV.pdf</div>
                  <div className="text-[11px] text-zinc-500">2-page international format</div>
                </a>

                <a
                  href={PERSONAL_INFO.cvGerman}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="PDF DE"
                  className="group p-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] hover:border-accent-secondary/40 transition-all space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase text-accent-secondary">
                      Deutsch
                    </span>
                    <Download className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-colors" />
                  </div>
                  <div className="text-sm font-semibold text-white">Lebenslauf.pdf</div>
                  <div className="text-[11px] text-zinc-500">German application ready</div>
                </a>
              </div>
            </SpotlightCard>
          </div>

          {/* Right Column: Interactive Quick-Launch Recruiter Pitch Composer (7 cols) */}
          <div className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8 h-full flex flex-col justify-between">
              <form onSubmit={handleComposeMail} className="space-y-6">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-2">
                    Instant Direct Outreach
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    Start a conversation in 10 seconds
                  </h3>
                  <p className="text-sm text-zinc-400 mt-1">
                    Select a role focus and launch a pre-formatted email directly to my inbox.
                  </p>
                </div>

                {/* Role Selector Pills */}
                <div className="space-y-2.5">
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    Opportunity Type
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {ROLE_TYPES.map((role) => {
                      const active = selectedRole === role;
                      return (
                        <button
                          type="button"
                          key={role}
                          onClick={() => setSelectedRole(role)}
                          className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all border ${
                            active
                              ? 'bg-accent/15 border-accent/45 text-white'
                              : 'bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/20'
                          }`}
                        >
                          {role}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Company / Team (Optional)
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Engineering Team @ Acme GmbH"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] focus:border-accent/60 focus:outline-none text-sm text-white placeholder:text-zinc-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-note"
                      className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Short Note (Optional)
                    </label>
                    <textarea
                      id="contact-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Share your stack, role link, or preferred time for a quick intro call..."
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] focus:border-accent/60 focus:outline-none text-sm text-white placeholder:text-zinc-500 resize-none transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <MagneticButton
                    type="submit"
                    cursorLabel="SEND"
                    className="relative isolate overflow-hidden px-6 py-3.5 rounded-full text-sm font-semibold text-[#05060a] gap-2 hover:brightness-110 shadow-[0_0_32px_-8px_rgb(var(--accent-rgb)/0.75)]"
                  >
                    <span
                      className="absolute inset-0 z-0"
                      style={{
                        background:
                          'linear-gradient(120deg, #ffffff 0%, rgb(var(--accent-rgb)) 65%, rgb(var(--accent-secondary-rgb)) 100%)',
                      }}
                    />
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      <span>Launch Pre-Filled Email</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </MagneticButton>

                  <span className="font-mono text-[11px] text-zinc-500">
                    Avg. response time: &lt; 24 hours
                  </span>
                </div>
              </form>
            </SpotlightCard>
          </div>
        </div>

        {/* Bottom Architectural Colophon Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2 text-xs text-zinc-500 font-mono">
            <span className="text-zinc-300 font-semibold">© 2026 Krish Parikh</span>
            <span>·</span>
            <span>Paderborn, Germany</span>
            <span>·</span>
            <span>React · TypeScript · WebGL GLSL · Lenis</span>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PERSONAL_INFO.githubPrimary}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-panel hover:border-white/25 font-mono text-[11px] text-zinc-300 hover:text-white transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>krish-0510</span>
            </a>
            <a
              href={PERSONAL_INFO.githubSecondary}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-panel hover:border-white/25 font-mono text-[11px] text-zinc-300 hover:text-white transition-colors"
            >
              <Github className="w-3.5 h-3.5 text-accent" />
              <span>coder-phoder</span>
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-panel hover:border-white/25 font-mono text-[11px] text-zinc-300 hover:text-white transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>

            <MagneticButton
              onClick={() => smoothScrollTo(0)}
              cursorLabel="TOP"
              ariaLabel="Scroll back to top"
              className="w-9 h-9 rounded-full glass-panel hover:border-accent/50 text-zinc-300 hover:text-accent ml-1"
            >
              <ArrowUp className="w-4 h-4" />
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
