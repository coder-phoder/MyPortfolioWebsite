import React, { useCallback, useEffect, useState } from 'react';
import { AmbientTheme, ToastItem } from '../types/portfolio';
import { PortfolioUIContext, THEME_METAS, THEME_ORDER } from './portfolioUI';

export const PortfolioUIProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<AmbientTheme>('obsidian-cyan');
  const [commandOpen, setCommandOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCommandOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, description?: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, description }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3200);
    },
    [dismissToast]
  );

  const setTheme = useCallback(
    (next: AmbientTheme) => {
      setThemeState(next);
      pushToast(`Atmosphere · ${THEME_METAS[next].label}`, 'Ambient WebGL shader & accents synced.');
    },
    [pushToast]
  );

  const cycleTheme = useCallback(() => {
    setThemeState((prev) => {
      const idx = THEME_ORDER.indexOf(prev);
      const next = THEME_ORDER[(idx + 1) % THEME_ORDER.length];
      pushToast(`Atmosphere · ${THEME_METAS[next].label}`, 'Ambient WebGL shader & accents synced.');
      return next;
    });
  }, [pushToast]);

  const copyToClipboard = useCallback(
    async (value: string, label: string) => {
      try {
        await navigator.clipboard.writeText(value);
        pushToast(`${label} copied`, value);
      } catch {
        pushToast(label, value);
      }
    },
    [pushToast]
  );

  return (
    <PortfolioUIContext.Provider
      value={{
        theme,
        themeMeta: THEME_METAS[theme],
        setTheme,
        cycleTheme,
        commandOpen,
        setCommandOpen,
        toasts,
        pushToast,
        dismissToast,
        copyToClipboard,
      }}
    >
      {children}
    </PortfolioUIContext.Provider>
  );
};
