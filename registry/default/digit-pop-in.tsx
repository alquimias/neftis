'use client';

import { motion } from 'motion/react';
import { spring } from '#lib/springs';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// DigitPopIn pops a numeric string in character by character on mount: each
// character springs up from a few px below with a short stagger, so a
// multi-digit value reads as landing left to right rather than flashing in
// at once. Characters after the decimal separator stagger on top of the
// whole-number stagger (one extra step per position), so the fractional
// part always settles last and reads as the "fine" part of the number.
// ---------------------------------------------------------------------------

const STEP_S = 0.03;

interface DigitPopInProps {
  text: string;
  className?: string;
  /** Off renders the text with no animation — a value that just updated via
   *  a live feed, where popping in again would read as noise. */
  animate?: boolean;
}

function decimalAnchorIndex(text: string): number {
  const comma = text.indexOf(',');
  const dot = text.indexOf('.');
  if (comma !== -1 && dot !== -1) return Math.max(comma, dot);
  if (comma !== -1) return comma;
  return dot;
}

/** 1-based stagger step for a character at `index`, counting an extra step
 *  per position once past the decimal separator. Exported so a consumer
 *  that re-implements the layout can keep the same stagger order. */
function staggerStep(index: number, text: string): number {
  const anchor = decimalAnchorIndex(text);
  if (anchor === -1 || index <= anchor) return index;
  return index + (index - anchor);
}

function DigitPopIn({ text, className, animate = true }: DigitPopInProps) {
  if (!animate) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={cn('inline-flex', className)}>
      {text.split('').map((char, index) => (
        <motion.span
          key={`${index}-${char}`}
          className="inline-block"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring.fast, delay: staggerStep(index, text) * STEP_S }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

DigitPopIn.displayName = 'DigitPopIn';

export { DigitPopIn, staggerStep };
export type { DigitPopInProps };
