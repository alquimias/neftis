'use client';

import { useEffect, useId, useRef } from 'react';
import { animate, useReducedMotion } from 'motion/react';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// ReelCounter is a slot-machine digit: each numeral column holds a strip of
// 0-9 repeated for `spins` full turns, and on mount the strip slides up past
// every intermediate digit before landing on the real one, blurring while it
// moves and sharpening as it settles (same idea as a mechanical odometer).
// Static characters (signs, separators, letters) render plain, un-staggered.
//
// This is a one-time reveal effect, not UI chrome, so it rides its own tween
// rather than one of the 3 spring tiers: a spinning reel reads right over
// ~1.2-1.8s, well outside what any spring.* tier targets.
// ---------------------------------------------------------------------------

const SPIN_DURATION_S = 1.2;
const SPIN_STAGGER_S = 0.09;
const DEFAULT_SPINS = 2;

interface ReelCounterProps {
  text: string;
  className?: string;
  /** Off (or reduced-motion) renders the final text with no spin. */
  animate?: boolean;
  /** Full 0-9 turns before landing on the real digit. */
  spins?: number;
}

type Token =
  | { kind: 'digit'; value: number; column: number; key: string }
  | { kind: 'static'; value: string; key: string };

function tokenize(text: string): Token[] {
  let column = 0;
  return text.split('').map((char, index) => {
    const digit = Number.parseInt(char, 10);
    if (Number.isNaN(digit)) {
      return { kind: 'static' as const, value: char, key: `${index}-${char}` };
    }
    const token = { kind: 'digit' as const, value: digit, column, key: `${index}-${char}` };
    column += 1;
    return token;
  });
}

function ReelColumn({ digit, column, spins }: { digit: number; column: number; spins: number }) {
  const filterId = useId().replace(/:/g, '');
  const stripRef = useRef<HTMLDivElement>(null);
  const blurRef = useRef<SVGFEGaussianBlurElement>(null);
  const cellCount = spins * 10 + 10;
  const cells = Array.from({ length: cellCount }, (_, i) => i % 10);
  const targetCell = spins * 10 + digit;

  useEffect(() => {
    const strip = stripRef.current;
    const blur = blurRef.current;
    if (!strip || !blur) return;

    const delay = column * SPIN_STAGGER_S;
    const controls = animate(0, 1, {
      duration: SPIN_DURATION_S,
      delay,
      ease: [0.22, 0.61, 0.36, 1],
      onUpdate: (progress) => {
        strip.style.transform = `translateY(${-(targetCell * progress)}em)`;
        blur.setAttribute('stdDeviation', `0 ${(1 - progress) * 3}`);
      },
    });

    return () => controls.stop();
  }, [targetCell, column]);

  return (
    <span className="relative inline-block h-[1em] w-[1ch] overflow-hidden align-baseline" style={{ filter: `url(#${filterId})` }}>
      <svg aria-hidden className="absolute size-0" focusable="false">
        <defs>
          <filter id={filterId}>
            <feGaussianBlur ref={blurRef} in="SourceGraphic" stdDeviation="0 3" />
          </filter>
        </defs>
      </svg>
      <div ref={stripRef} className="absolute inset-x-0 top-0 flex flex-col">
        {cells.map((cell, index) => (
          <span key={index} className="flex h-[1em] items-center justify-center tabular-nums">
            {cell}
          </span>
        ))}
      </div>
    </span>
  );
}

function ReelCounter({ text, className, animate: shouldAnimate = true, spins = DEFAULT_SPINS }: ReelCounterProps) {
  const prefersReducedMotion = useReducedMotion();

  if (!shouldAnimate || prefersReducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    // role="img": a bare span reads every strip cell to a screen reader;
    // this rolls the whole thing up to a single, final aria-label.
    <span className={cn('inline-flex', className)} role="img" aria-label={text}>
      {tokenize(text).map((token) =>
        token.kind === 'static' ? (
          <span key={token.key} className="inline-block whitespace-pre">
            {token.value}
          </span>
        ) : (
          <ReelColumn key={token.key} digit={token.value} column={token.column} spins={spins} />
        ),
      )}
    </span>
  );
}

ReelCounter.displayName = 'ReelCounter';

export { ReelCounter };
export type { ReelCounterProps };
