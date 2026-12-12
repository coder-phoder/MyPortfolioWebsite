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
