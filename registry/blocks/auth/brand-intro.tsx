'use client';

import type { ReactNode } from 'react';
import { cn } from '#lib/utils';
import { fontWeights } from '#lib/font-weight';
import { typeClass } from '#lib/size-context';

// ---------------------------------------------------------------------------
// A mark, an eyebrow, a display title and a description — the richer
// alternative to AuthPanel's default letter mark, for a login or register
// screen that wants to say more about the product. Pass it as `panel` on
// LoginPage/RegisterPage. `logo` takes whatever mark you render (an `<img>`,
// an inline SVG, your own component) — none renders if omitted.
// ---------------------------------------------------------------------------

interface BrandIntroProps {
  logo?: ReactNode;
  eyebrow?: string;
  title: string;
  description: string;
  className?: string;
}

function BrandIntro({ logo, eyebrow, title, description, className }: BrandIntroProps) {
  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {logo ? <div className="mb-3 flex size-16 items-center justify-center">{logo}</div> : null}
      {eyebrow ? (
        <span
          className={cn(typeClass('caption'), 'text-foreground')}
          style={{ fontVariationSettings: fontWeights.semibold }}
        >
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={cn(typeClass('display'), 'text-foreground')}
        style={{ fontVariationSettings: fontWeights.semibold }}
      >
        {title}
      </h2>
      <p className={cn(typeClass('body'), 'max-w-xs text-muted-foreground')}>{description}</p>
    </div>
  );
}

export { BrandIntro };
export type { BrandIntroProps };
