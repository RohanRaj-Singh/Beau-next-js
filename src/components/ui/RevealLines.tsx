'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

import { lineReveal, stagger } from '@/lib/motion';

interface LinesProps {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
}

/** Masked line-by-line reveal for editorial headlines. */
export function RevealLines({ lines, className, lineClassName }: LinesProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div className={className}>
        {lines.map((line, index) => (
          <div key={index} className={lineClassName}>
            {line}
          </div>
        ))}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      variants={stagger}
      initial="hidden"
      animate="show"
      aria-label={lines.map((line) => (typeof line === 'string' ? line : '')).join(' ')}
    >
      {lines.map((line, index) => (
        <span key={index} className={`block overflow-hidden ${lineClassName ?? ''}`}>
          <motion.span className="block" variants={lineReveal} aria-hidden>
            {line}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
}
