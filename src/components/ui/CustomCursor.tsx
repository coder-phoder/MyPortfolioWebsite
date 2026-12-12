import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string>('');
  const [isPointer, setIsPointer] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || reduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorEl = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        setLabel(cursorEl.getAttribute('data-cursor') || '');
        setIsPointer(true);
        return;
      }

      setLabel('');
      const interactive = target.closest('a, button, input, textarea, [role="button"]');
      setIsPointer(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const hasLabel = label.length > 0;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden lg:block" aria-hidden="true">
      {/* Fluid outer halo / contextual pill */}
      <motion.div
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border backdrop-blur-md transition-[width,height,background-color,border-color] duration-200"
        style={{
          x: ringX,
          y: ringY,
          opacity: visible ? 1 : 0,
          width: hasLabel ? 84 : isPointer ? 42 : 30,
          height: hasLabel ? 30 : isPointer ? 42 : 30,
          scale: isPressed ? 0.86 : 1,
          borderColor: hasLabel
            ? 'rgb(var(--accent-rgb) / 0.7)'
            : isPointer
              ? 'rgb(var(--accent-rgb) / 0.55)'
              : 'rgba(255, 255, 255, 0.22)',
          backgroundColor: hasLabel
            ? 'rgba(5, 6, 10, 0.82)'
            : isPointer
              ? 'rgb(var(--accent-rgb) / 0.1)'
              : 'transparent',
        }}
      >
        {hasLabel && (
          <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-white whitespace-nowrap">
            {label}
          </span>
        )}
      </motion.div>

      {/* Precision inner tracking dot */}
      {!hasLabel && (
        <motion.div
          className="fixed top-0 left-0 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            x: mouseX,
            y: mouseY,
            opacity: visible ? 1 : 0,
            backgroundColor: 'rgb(var(--accent-rgb))',
            boxShadow: '0 0 12px rgb(var(--accent-rgb) / 0.9)',
          }}
        />
      )}
    </div>
  );
};
