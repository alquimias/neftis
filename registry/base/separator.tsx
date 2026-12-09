'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { Separator as SeparatorPrimitive } from '@base-ui/react/separator';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// Separator is a single hairline, horizontal or vertical. It carries no
// motion and no size-ladder variant of its own: a divider between dense and
// comfortable rows is still 1px, and it's never what moves.
// ---------------------------------------------------------------------------

interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
  /** @default 'horizontal' */
  orientation?: 'horizontal' | 'vertical';
  /** Purely visual (no semantic break between the content around it) when
   *  true, so it drops out of the accessibility tree. @default false */
  decorative?: boolean;
}

const Separator = forwardRef<HTMLDivElement, SeparatorProps>(
  ({ orientation = 'horizontal', decorative = false, className, ...props }, ref) => (
    <SeparatorPrimitive
      ref={ref}
      orientation={orientation}
      role={decorative ? undefined : 'separator'}
      className={cn(
        'shrink-0 bg-border/60',
        orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px',
        className,
      )}
      {...props}
    />
  ),
);

Separator.displayName = 'Separator';

export { Separator };
export type { SeparatorProps };
