'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { motion } from 'motion/react';
import { Progress as ProgressPrimitive } from '@base-ui/react/progress';
import { cn } from '#lib/utils';
import { omit } from '#lib/omit';
import { spring } from '#lib/springs';
import { useShape } from '#lib/shape-context';
import { useSize, type SizeVariant } from '#lib/size-context';

// ---------------------------------------------------------------------------
// Progress is a filled track: the indicator's width springs to the new
// percentage on spring.moderate instead of jumping, so a value that updates
// in bursts (an upload's progress events) still reads as continuous motion.
// `value={null}` renders indeterminate: the fill loses its width spring and
// sweeps on a linear loop instead, since there's no destination to settle on.
// ---------------------------------------------------------------------------

interface ProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, 'value'> {
  /** The current value, 0-max. `null` renders an indeterminate sweep. */
  value: number | null;
  /** @default 100 */
  max?: number;
  /** Accessible name; the track has no visible label of its own. */
  label?: string;
  /** Pins the track height to one step of the size ladder.
   *  Omitted, it follows the surrounding SizeProvider. */
  size?: SizeVariant;
}

// Track height per ladder step. A 6px compact bar still clears the 2px
// corner radius it shares with the shape system's rounded/pill variants.
const HEIGHT = { default: 8, compact: 6 } as const;

const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  ({ value, max = 100, label, size, className, ...props }, ref) => {
    const sizeClasses = useSize(size);
    const shape = useShape();
    const sharp = shape.variant === 'sharp';
    const pct = value == null ? null : Math.min(100, Math.max(0, (value / max) * 100));

    return (
      <ProgressPrimitive.Root
        ref={ref}
        value={value}
        max={max}
        aria-label={label}
        className={cn('w-full', className)}
        {...props}
      >
        <ProgressPrimitive.Track
          className={cn(
            'relative w-full overflow-hidden bg-[rgb(var(--overlay)/0.08)]',
            sharp ? 'rounded-none' : 'rounded-full',
          )}
          style={{ height: HEIGHT[sizeClasses.variant] }}
        >
          <ProgressPrimitive.Indicator
            // Renders Base UI's indicator as the motion.div. Motion claims
            // onDrag* and onAnimationStart for its own callbacks, so the DOM
            // drag and animation handlers are dropped before spreading the
            // rest; Base UI's style is kept and width/x layer on top.
            render={(indicatorProps) => {
              const { style: baseStyle, ...baseProps } =
                indicatorProps as React.HTMLAttributes<HTMLDivElement>;
              const rest = omit(baseProps, [
                'onDrag',
                'onDragStart',
                'onDragEnd',
                'onAnimationStart',
                'onAnimationEnd',
                'onAnimationIteration',
              ]);
              return (
                <motion.div
                  {...rest}
                  className={cn(
                    'absolute inset-y-0 left-0 bg-[var(--fluid-accent,#6B97FF)]',
                    sharp ? 'rounded-none' : 'rounded-full',
                  )}
                  initial={false}
                  style={pct == null ? { ...baseStyle, width: '40%' } : baseStyle}
                  animate={
                    pct == null
                      ? { x: ['-100%', '150%'] }
                      : { width: `${pct}%`, x: 0 }
                  }
                  transition={
                    pct == null
                      ? { repeat: Infinity, duration: 1.1, ease: 'linear' }
                      : spring.moderate
                  }
                />
              );
            }}
          />
        </ProgressPrimitive.Track>
      </ProgressPrimitive.Root>
    );
  },
);

Progress.displayName = 'Progress';

export { Progress };
export type { ProgressProps };
