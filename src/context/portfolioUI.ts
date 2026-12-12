import { createContext, useContext } from 'react';
import { AmbientTheme, ThemeMeta, ToastItem } from '../types/portfolio';

export const THEME_METAS: Record<AmbientTheme, ThemeMeta> = {
  'obsidian-cyan': {
    id: 'obsidian-cyan',
    label: 'Obsidian Cyan',
    swatch: '#38bdf8',
    secondarySwatch: '#818cf8',
    shaderColors: {
      base: [0.018, 0.022, 0.042],
      primary: [0.06, 0.34, 0.58],
      secondary: [0.22, 0.16, 0.56],
      tertiary: [0.04, 0.44, 0.52],
    },
  },
  'aurora-emerald': {
    id: 'aurora-emerald',
    label: 'Aurora Emerald',
    swatch: '#34d399',
    secondarySwatch: '#22d3ee',
    shaderColors: {
      base: [0.014, 0.032, 0.028],
      primary: [0.05, 0.44, 0.34],
      secondary: [0.04, 0.32, 0.46],
      tertiary: [0.16, 0.42, 0.18],
    },
  },
  'solar-amber': {
    id: 'solar-amber',
    label: 'Solar Amber',
    swatch: '#fbbf24',
    secondarySwatch: '#fb7185',
    shaderColors: {
      base: [0.036, 0.02, 0.024],
      primary: [0.56, 0.32, 0.08],
      secondary: [0.52, 0.14, 0.28],
      tertiary: [0.46, 0.22, 0.1],
    },
  },
};

export const THEME_ORDER: AmbientTheme[] = ['obsidian-cyan', 'aurora-emerald', 'solar-amber'];

export interface PortfolioUIContextValue {
  theme: AmbientTheme;
  themeMeta: ThemeMeta;
  setTheme: (next: AmbientTheme) => void;
  cycleTheme: () => void;
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  toasts: ToastItem[];
  pushToast: (title: string, description?: string) => void;
  dismissToast: (id: string) => void;
  copyToClipboard: (value: string, label: string) => Promise<void>;
}

export const PortfolioUIContext = createContext<PortfolioUIContextValue | null>(null);

export const usePortfolioUI = () => {
  const ctx = useContext(PortfolioUIContext);
  if (!ctx) {
    throw new Error('usePortfolioUI must be used inside PortfolioUIProvider');
  }
  return ctx;
};
