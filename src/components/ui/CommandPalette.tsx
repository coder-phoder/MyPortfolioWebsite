import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Compass,
  Copy,
  FileText,
  Github,
  Linkedin,
  Palette,
  Search,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { THEME_METAS, THEME_ORDER, usePortfolioUI } from '../../context/portfolioUI';
import { FLAGSHIP_PROJECTS, NAV_ITEMS, PERSONAL_INFO } from '../../data/portfolioData';
import { smoothScrollTo } from '../../utils/scroll';

interface CommandItem {
  id: string;
  group: 'Navigate' | 'Live Platforms' | 'Quick Actions' | 'Atmosphere';
  label: string;
  hint?: string;
  icon: React.ElementType;
  action: () => void;
}

export const CommandPalette: React.FC = () => {
  const { commandOpen, setCommandOpen, setTheme, copyToClipboard } = usePortfolioUI();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items: CommandItem[] = useMemo(() => {
    const navActions: CommandItem[] = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      group: 'Navigate',
      label: `Jump to ${item.label}`,
      hint: `#${item.id}`,
      icon: Compass,
      action: () => smoothScrollTo(`#${item.id}`),
    }));

    const projectActions: CommandItem[] = FLAGSHIP_PROJECTS.filter((p) => p.liveUrl).map((p) => ({
      id: `proj-${p.id}`,
      group: 'Live Platforms',
      label: `Open ${p.title}`,
      hint: p.liveLabel,
      icon: ArrowUpRight,
      action: () => window.open(p.liveUrl, '_blank', 'noopener,noreferrer'),
    }));

    const quickActions: CommandItem[] = [
      {
        id: 'copy-email',
        group: 'Quick Actions',
        label: 'Copy Email Address',
        hint: PERSONAL_INFO.email,
        icon: Copy,
        action: () => copyToClipboard(PERSONAL_INFO.email, 'Email'),
      },
      {
        id: 'copy-phone',
        group: 'Quick Actions',
        label: 'Copy German Phone Number',
        hint: PERSONAL_INFO.phone,
        icon: Copy,
        action: () => copyToClipboard(PERSONAL_INFO.phone, 'Phone'),
      },
      {
        id: 'cv-en',
        group: 'Quick Actions',
        label: 'Open English CV (PDF)',
        hint: 'Krish_Parikh_CV.pdf',
        icon: FileText,
        action: () => window.open(PERSONAL_INFO.cvEnglish, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'cv-de',
        group: 'Quick Actions',
        label: 'Open German Lebenslauf (PDF)',
        hint: 'Krish_Parikh_Lebenslauf.pdf',
        icon: FileText,
        action: () => window.open(PERSONAL_INFO.cvGerman, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'github',
        group: 'Quick Actions',
        label: 'Visit GitHub (krish-0510)',
        hint: 'github.com/krish-0510',
        icon: Github,
        action: () => window.open(PERSONAL_INFO.githubPrimary, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'linkedin',
        group: 'Quick Actions',
        label: 'Visit LinkedIn Profile',
        hint: 'in/krish2004parikh',
        icon: Linkedin,
        action: () => window.open(PERSONAL_INFO.linkedin, '_blank', 'noopener,noreferrer'),
      },
    ];

    const themeActions: CommandItem[] = THEME_ORDER.map((id) => ({
      id: `theme-${id}`,
      group: 'Atmosphere',
      label: `Switch Atmosphere → ${THEME_METAS[id].label}`,
      hint: 'WebGL Shader',
      icon: Palette,
      action: () => setTheme(id),
    }));

    return [...navActions, ...projectActions, ...quickActions, ...themeActions];
  }, [copyToClipboard, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.label.toLowerCase().includes(q) ||
        it.group.toLowerCase().includes(q) ||
        (it.hint && it.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, commandOpen]);

  useEffect(() => {
    if (commandOpen) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [commandOpen]);

  const execute = (item: CommandItem) => {
    setCommandOpen(false);
    item.action();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      execute(filtered[activeIndex]);
    }
  };

  return (
    <AnimatePresence>
      {commandOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => setCommandOpen(false)}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            onKeyDown={onKeyDown}
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl glass-panel-strong shadow-2xl"
          >
            {/* Input Bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08]">
              <Search className="w-4 h-4 text-zinc-400 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, jump to section, or switch shader theme..."
                className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                onClick={() => setCommandOpen(false)}
                className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close command palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[54vh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-12 text-center text-sm text-zinc-500">
                  No commands match “{query}”.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => execute(item)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                        active
                          ? 'bg-white/[0.09] text-white'
                          : 'text-zinc-300 hover:bg-white/[0.05]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                            active
                              ? 'border-accent/50 bg-accent/15 text-accent'
                              : 'border-white/[0.07] bg-white/[0.03] text-zinc-400'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-medium truncate">{item.label}</div>
                          <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                            {item.group}
                          </div>
                        </div>
                      </div>
                      {item.hint && (
                        <span className="font-mono text-xs text-zinc-500 truncate max-w-[180px]">
                          {item.hint}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Key Hints */}
            <div className="flex items-center justify-between px-4 py-2.5 border-t border-white/[0.07] bg-white/[0.02] text-[11px] font-mono text-zinc-500">
              <div className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-accent" />
                <span>KP // Command Center</span>
              </div>
              <div className="flex items-center gap-3">
                <span>
                  <kbd className="keycap px-1.5 py-0.5 rounded text-[10px] text-zinc-300">↑↓</kbd> navigate
                </span>
                <span>
                  <kbd className="keycap px-1.5 py-0.5 rounded text-[10px] text-zinc-300">↵</kbd> run
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-accent">
                  <Sparkles className="w-3 h-3" /> ⌘K
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
