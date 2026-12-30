'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { spring } from '#lib/springs';
import { useShape } from '#lib/shape-context';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// SuccessCheck is the confirmation mark for a finished action: a filled
// disc in the theme's success color with a check inside.
//
// Enter, in two beats: the disc rises half its own height from below while
// it fades in and its blur clears, on spring.slow (it is the whole mark, so
// it rides the largest tier and keeps the tier's small bounce). Once the
// disc has landed, the check draws itself stroke by stroke on
// spring.moderate, so the eye reads "a surface arrived" and then "it says
// done" instead of both at once.
//
// Exit is quicker and in place: the check is gone within spring.fast.exit
// while the disc blurs and fades out over spring.slow.exit — no travel, so a dismissal reads as final rather than
// the entrance replayed backwards.
//
// `show` drives it. Flip it to false and back (or change `key`) to replay.
// A mark that mounts already shown sits still (a page revisited after the
// action), unless `appear` asks it to play the entrance on mount (the
// screen that replaces a form the moment it is sent).
// Reduced motion (MotionConfig reducedMotion="user") drops the rise and
// keeps the fades.
// ---------------------------------------------------------------------------

/** How far below its resting place the disc starts, as a share of its own
 *  height — y is a transform, so a percentage scales with `size`. */
const RISE = '50%';
/** Blur the disc carries while it is still arriving or already leaving.
 *  The same 4px the icon swaps use, so every blur in the system matches. */
const BLUR = 'blur(4px)';

// The rise is a spring; opacity and blur ride a tween of the same tier's
// length, because blur is a filter string a spring cannot drive and a
// critically damped fade would look done long before the disc lands.
const fade = { type: 'tween' as const, duration: spring.slow.duration, ease: 'easeOut' as const };

const disc = {
  hidden: { opacity: 0, y: RISE, filter: BLUR },
  shown: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { ...spring.slow, opacity: fade, filter: fade },
  },
  gone: {
    opacity: 0,
    y: 0,
    filter: BLUR,
    transition: { type: 'tween' as const, ...spring.slow.exit, ease: 'easeIn' as const },
  },
};

interface SuccessCheckProps
  extends Omit<
    React.HTMLAttributes<HTMLSpanElement>,
    'children' | 'onAnimationStart' | 'onDrag' | 'onDragStart' | 'onDragEnd'
  > {
  /** Mounts the mark with its entrance, unmounts it with its exit. */
  show?: boolean;
  /** Diameter in px. The check and the stroke scale with it. */
  size?: number;
  /** What a screen reader hears when the mark appears. */
  label?: string;
  /** Plays the entrance when the mark mounts already shown. Off, it mounts
   *  still and only animates later changes of `show`. */
  appear?: boolean;
}

const SuccessCheck = React.forwardRef<HTMLSpanElement, SuccessCheckProps>(
  ({ show = true, size = 40, label = 'Done', appear = false, className, style, ...props }, ref) => {
    const round = useShape().variant === 'sharp' ? 'rounded-none' : 'rounded-full';

    return (
      <span
        ref={ref}
        role="status"
        aria-live="polite"
        className={cn('inline-grid shrink-0 place-items-center', className)}
        style={{ width: size, height: size, ...style }}
        {...props}
      >
        <AnimatePresence initial={appear}>
          {show && (
            <motion.span
              key="success-check"
              className={cn(
                'col-start-1 row-start-1 flex size-full items-center justify-center bg-[var(--success)] text-background',
                round,
              )}
              initial="hidden"
              animate="shown"
              exit="gone"
              variants={disc}
            >
              <span className="sr-only">{label}</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="size-1/2 overflow-visible"
              >
                <motion.path
                  d="M5.5 12.5l4.25 4.25L18.5 8"
                  stroke="currentColor"
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  exit={{
                    pathLength: 0,
                    opacity: 0,
                    transition: { type: 'tween', ...spring.fast.exit, ease: 'easeIn' },
                  }}
                  transition={{
                    pathLength: { ...spring.moderate, delay: spring.slow.duration },
                    opacity: { ...spring.fast, delay: spring.slow.duration },
                  }}
                />
              </svg>
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    );
  },
);

SuccessCheck.displayName = 'SuccessCheck';

export { SuccessCheck };
export type { SuccessCheckProps };
