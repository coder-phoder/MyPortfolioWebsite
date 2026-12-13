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
};

// Journey colors are now driven by scroll interpolation, not theme cycling.
// Each theme is a static anchor; shader hue follows scroll progress from 0→1.
export type AmbientTheme = 'obsidian-cyan';

export interface PortfolioUIContextValue {
  theme: AmbientTheme;
  themeMeta: ThemeMeta;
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