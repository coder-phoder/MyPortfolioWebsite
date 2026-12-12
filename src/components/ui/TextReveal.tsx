import React from 'react';
import { motion } from 'framer-motion';

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export const TextReveal: React.FC<TextRevealProps> = ({
  children,
  className = '',
  delay = 0,
  immediate = false,
}) => {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '108%', opacity: 0.001 }}
        animate={immediate ? { y: '0%', opacity: 1 } : undefined}
        whileInView={immediate ? undefined : { y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: 0.78,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.span>
    </span>
  );
};

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
}) => {
  const isCenter = align === 'center';

  return (
    <div className={`mb-14 md:mb-20 ${isCenter ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'}`}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`inline-flex items-center gap-2.5 mb-5 ${isCenter ? 'justify-center' : ''}`}
      >
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{
            backgroundColor: 'rgb(var(--accent-rgb))',
            boxShadow: '0 0 12px rgb(var(--accent-rgb))',
          }}
        />
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-400">
          {eyebrow}
        </span>
      </motion.div>

      <h2 className="font-display text-3xl sm:text-5xl md:text-[3.5rem] font-bold tracking-[-0.03em] leading-[1.05] text-white">
        <TextReveal delay={0.05}>{title}</TextReveal>
      </h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className={`mt-5 text-base sm:text-lg text-zinc-400 leading-relaxed ${
            isCenter ? 'mx-auto max-w-2xl' : 'max-w-2xl'
          }`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
};
