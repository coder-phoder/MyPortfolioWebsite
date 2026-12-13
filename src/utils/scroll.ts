import Lenis from 'lenis';

let lenisInstance: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null) {
  lenisInstance = instance;
}

export function smoothScrollTo(target: string | number) {
  if (typeof target === 'string') {
    const el = document.querySelector(target);
    if (!el) return;
    if (lenisInstance) {
      lenisInstance.scrollTo(el as HTMLElement, { offset: -72, duration: 1.15 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return;
  }

  if (lenisInstance) {
    lenisInstance.scrollTo(target, { duration: 1.15 });
  } else {
    window.scrollTo({ top: target, behavior: 'smooth' });
  }
}

export type RgbTriple = [number, number, number];

export interface JourneyColors {
  accent: RgbTriple;
  secondary: RgbTriple;
  tertiary: RgbTriple;
  base: RgbTriple;
}

const JOURNEY_STOPS: JourneyColors[] = [
  { accent: [240, 160, 75], secondary: [228, 87, 46], tertiary: [246, 193, 119], base: [0.03, 0.018, 0.01] },
  { accent: [167, 139, 250], secondary: [124, 111, 240], tertiary: [56, 189, 248], base: [0.022, 0.02, 0.04] },
  { accent: [56, 189, 248], secondary: [129, 140, 248], tertiary: [34, 211, 238], base: [0.018, 0.022, 0.042] },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mix3 = (a: RgbTriple, b: RgbTriple, t: number): RgbTriple => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
  lerp(a[2], b[2], t),
];

/** Colour of the journey at scroll progress p (0 = Ahmedabad ember, 1 = Paderborn sky). */
export function journeyColorsAt(p: number): JourneyColors {
  const t = Math.min(1, Math.max(0, p));
  const seg = t < 0.5 ? 0 : 1;
  const local = seg === 0 ? t / 0.5 : (t - 0.5) / 0.5;
  const a = JOURNEY_STOPS[seg];
  const b = JOURNEY_STOPS[seg + 1];
  return {
    accent: mix3(a.accent, b.accent, local),
    secondary: mix3(a.secondary, b.secondary, local),
    tertiary: mix3(a.tertiary, b.tertiary, local),
    base: mix3(a.base, b.base, local),
  };
}
