import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Command, FileText, Menu, X } from 'lucide-react';
import { THEME_METAS, THEME_ORDER, usePortfolioUI } from '../../context/portfolioUI';
import { NAV_ITEMS, PERSONAL_INFO } from '../../data/portfolioData';
import { smoothScrollTo } from '../../utils/scroll';

function getPaderbornTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Berlin',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export const Navbar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const { theme, setTheme, setCommandOpen } = usePortfolioUI();
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [localTime, setLocalTime] = useState(getPaderbornTime);

  useEffect(() => {
    const timer = window.setInterval(() => setLocalTime(getPaderbornTime()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const offset = window.scrollY + window.innerHeight * 0.35;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= offset) {
            setActiveId(NAV_ITEMS[i].id);
            break;
          }
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    smoothScrollTo(`#${id}`);
  };

  return (
    <>
      {/* Top scroll-progress energy hairline */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-[80] origin-left pointer-events-none"
        style={{
          scaleX: smoothProgress,
          background:
            'linear-gradient(90deg, rgb(var(--accent-rgb)), rgb(var(--accent-secondary-rgb)), rgb(var(--accent-tertiary-rgb)))',
          boxShadow: '0 0 14px rgb(var(--accent-rgb) / 0.75)',
        }}
      />

      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          {/* Left Identity & Live Paderborn Clock */}
          <motion.button
            onClick={() => handleNav('home')}
            data-cursor="TOP"
            className="pointer-events-auto flex items-center gap-3 px-3.5 py-2 rounded-full glass-panel hover:border-white/20 transition-all"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="w-7 h-7 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center font-display font-extrabold text-xs text-white">
              KP
            </span>
            <div className="hidden sm:flex flex-col text-left leading-none">
              <span className="text-xs font-semibold text-white tracking-tight">Krish Parikh</span>
              <span className="font-mono text-[10px] text-zinc-400 tabular-nums mt-0.5">
                Paderborn · {localTime} CET
              </span>
            </div>
          </motion.button>

          {/* Center Floating Glass Dock */}
          <nav
            aria-label="Primary"
            className={`pointer-events-auto hidden lg:flex items-center gap-1 p-1.5 rounded-full transition-all duration-300 ${
              scrolled ? 'glass-panel-strong' : 'glass-panel'
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/[0.1] border border-white/[0.14]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Theme Swatches, Cmd+K, CV, Mobile Menu */}
          <div className="pointer-events-auto flex items-center gap-2">
            {/* Ambient Shader Theme Switcher */}
            <div
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-2 rounded-full glass-panel"
              role="group"
              aria-label="Ambient shader atmosphere"
            >
              {THEME_ORDER.map((id) => {
                const meta = THEME_METAS[id];
                const selected = theme === id;
                return (
                  <button
                    key={id}
                    onClick={() => setTheme(id)}
                    title={`Atmosphere: ${meta.label}`}
                    aria-label={`Switch atmosphere to ${meta.label}`}
                    className={`w-4 h-4 rounded-full transition-transform duration-200 flex items-center justify-center ${
                      selected ? 'scale-110 ring-2 ring-white/80 ring-offset-1 ring-offset-[#05060a]' : 'opacity-65 hover:opacity-100 hover:scale-105'
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${meta.swatch}, ${meta.secondarySwatch})`,
                    }}
                  />
                );
              })}
            </div>

            {/* Cmd+K Command Center trigger */}
            <button
              onClick={() => setCommandOpen(true)}
              data-cursor="CMD"
              className="hidden md:inline-flex items-center gap-2 px-3 py-2 rounded-full glass-panel hover:border-white/25 text-xs text-zinc-300 hover:text-white transition-all"
              aria-label="Open command palette"
            >
              <Command className="w-3.5 h-3.5 text-accent" />
              <kbd className="font-mono text-[11px] text-zinc-400">⌘K</kbd>
            </button>

            {/* Quick CV Link */}
            <a
              href={PERSONAL_INFO.cvEnglish}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="PDF"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-[#05060a] transition-all hover:brightness-110 active:scale-95"
              style={{
                background:
                  'linear-gradient(135deg, #ffffff 0%, rgb(var(--accent-rgb)) 100%)',
                boxShadow: '0 0 24px -6px rgb(var(--accent-rgb) / 0.75)',
              }}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>CV</span>
            </a>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="lg:hidden p-2.5 rounded-full glass-panel text-zinc-200 hover:text-white"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-4 top-20 z-50 lg:hidden rounded-2xl glass-panel-strong p-4 space-y-3"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`px-3.5 py-2.5 rounded-xl text-left text-sm font-medium transition-colors ${
                    activeId === item.id
                      ? 'bg-white/10 text-white border border-white/15'
                      : 'text-zinc-400 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] text-zinc-400">Shader:</span>
                {THEME_ORDER.map((id) => {
                  const meta = THEME_METAS[id];
                  return (
                    <button
                      key={id}
                      onClick={() => setTheme(id)}
                      className={`w-5 h-5 rounded-full ${
                        theme === id ? 'ring-2 ring-white ring-offset-1 ring-offset-[#05060a]' : 'opacity-65'
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${meta.swatch}, ${meta.secondarySwatch})`,
                      }}
                      aria-label={meta.label}
                    />
                  );
                })}
              </div>

              <button
                onClick={() => {
                  setMobileOpen(false);
                  setCommandOpen(true);
                }}
                className="px-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/10 font-mono text-xs text-zinc-300"
              >
                ⌘K Search
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
