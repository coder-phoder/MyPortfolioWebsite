export type AmbientTheme = 'obsidian-cyan' | 'aurora-emerald' | 'solar-amber';

export interface ThemeMeta {
  id: AmbientTheme;
  label: string;
  swatch: string;
  secondarySwatch: string;
  shaderColors: {
    base: [number, number, number];
    primary: [number, number, number];
    secondary: [number, number, number];
    tertiary: [number, number, number];
  };
}

export type FlagshipPreviewKind = 'getsubmate' | 'projectly' | 'jacktech' | 'devtools';

export interface FlagshipProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  period: string;
  status: string;
  role: string;
  tagline: string;
  description: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
  architecture: {
    challenge: string;
    solution: string;
    engineeringNotes: string[];
  };
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  previewKind: FlagshipPreviewKind;
}

export type LabCategory = 'All' | 'Daily Expo Apps' | 'Full-Stack Archive' | 'Hackathons';

export interface LabProject {
  id: string;
  title: string;
  category: Exclude<LabCategory, 'All'>;
  summary: string;
  stack: string[];
  badge?: string;
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
}

export interface SkillDomain {
  id: string;
  title: string;
  eyebrow: string;
  summary: string;
  items: {
    name: string;
    note?: string;
    featured?: boolean;
  }[];
}

export interface TimelineEntry {
  id: string;
  period: string;
  kind: 'Education' | 'Experience' | 'Training';
  title: string;
  organization: string;
  location: string;
  badge?: string;
  summary: string;
  bullets: string[];
}

export interface AchievementItem {
  id: string;
  year: string;
  rank: string;
  title: string;
  organization: string;
  detail: string;
  highlight?: boolean;
}

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
}
