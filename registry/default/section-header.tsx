'use client';

import type { ReactNode } from 'react';
import { cn } from '#lib/utils';
import { fontWeights } from '#lib/font-weight';
import { typeClass } from '#lib/size-context';

// ---------------------------------------------------------------------------
// SectionHeader titles a section inside a page. `plain` is a bare title row;
// `accent` adds a colored dot (the section's own color, for a page with
// several colored sections) and reveals in with `reveal-product-subtle`
// (see /docs/reveal) — a mount-triggered fade/rise, not a scroll-triggered
// one, since a section header is usually already in view when it mounts.
// ---------------------------------------------------------------------------

export interface SectionHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  variant?: 'accent' | 'plain';
  /** Dot color for `accent`. Any valid CSS color value. */
  dotColor?: string;
  className?: string;
  /** Default true for `accent`. Ignored by `plain`. */
  animateReveal?: boolean;
}

function SectionHeader({
  title,
  description,
  actions,
  variant = 'plain',
  dotColor = 'var(--fluid-accent, #6B97FF)',
  className,
  animateReveal = true,
}: SectionHeaderProps) {
  if (variant === 'accent') {
    return (
      <div className={cn('space-y-1 border-b border-border pb-3', className)}>
        <div className={cn(animateReveal && 'reveal-product-subtle')}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-2">
              <div
                className="size-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: dotColor }}
                aria-hidden
              />
              <h2
                className={cn('text-foreground', typeClass('title'))}
                style={{ fontVariationSettings: fontWeights.semibold }}
              >
                {title}
              </h2>
            </div>
            {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
          </div>
          {description ? (
            <p className={cn('pl-[18px] text-muted-foreground', typeClass('body'))}>
              {description}
            </p>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('flex flex-wrap items-start justify-between gap-4', className)}>
      <div className="min-w-0 space-y-1">
        <h2
          className={cn('text-foreground', typeClass('title'))}
          style={{ fontVariationSettings: fontWeights.semibold }}
        >
          {title}
        </h2>
        {description ? (
          <p className={cn('text-muted-foreground', typeClass('body'))}>{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
    </div>
  );
}

SectionHeader.displayName = 'SectionHeader';

export { SectionHeader };
