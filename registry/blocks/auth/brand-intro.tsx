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
//
// `tone="brand"` is the form side of LoginScreen: the eyebrow in the brand
// color and a larger title, staggered in. It paints with the brand colors
// that marketing-tokens ships.
// ---------------------------------------------------------------------------

interface BrandIntroProps {
  /** @default "default" */
  tone?: 'default' | 'brand';
  /** The title's heading level: `h1` when it names the page. @default "h2" */
  as?: 'h1' | 'h2';
  logo?: ReactNode;
  eyebrow?: string;
  title: string;
  description: string;
  className?: string;
}

const TONES = {
  default: {
    root: 'gap-3',
    eyebrow: cn(typeClass('caption'), 'text-foreground'),
    title: cn(typeClass('display'), 'text-foreground'),
    description: cn(typeClass('body'), 'max-w-xs text-muted-foreground'),
    weight: { fontVariationSettings: fontWeights.semibold },
  },
  brand: {
    root: 'reveal-items',
    eyebrow: 'text-xs leading-6 font-bold tracking-wider text-brand-soft uppercase',
    title:
      'mb-3 font-display text-4xl leading-none font-extrabold tracking-tight text-foreground lg:text-5xl dark:text-white',
    description:
      'text-xs leading-relaxed font-normal text-muted-foreground lg:text-sm dark:text-brand-lavender',
    weight: undefined,
  },
} as const;

function BrandIntro({
  tone = 'default',
  as: Title = 'h2',
  logo,
  eyebrow,
  title,
  description,
  className,
}: BrandIntroProps) {
  const styles = TONES[tone];
  return (
    <div className={cn('flex flex-col', styles.root, className)}>
      {logo ? <div className="mb-3 flex size-16 items-center justify-center">{logo}</div> : null}
      {eyebrow ? (
        <span className={styles.eyebrow} style={styles.weight}>
          {eyebrow}
        </span>
      ) : null}
      <Title className={styles.title} style={styles.weight}>
        {title}
      </Title>
      <p className={styles.description}>{description}</p>
    </div>
  );
}

export { BrandIntro };
export type { BrandIntroProps };
