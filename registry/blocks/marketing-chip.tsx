import type { ReactNode } from 'react';
import { typeClass } from '#lib/size-context';
import { fontWeights } from '#lib/font-weight';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// The small marks a landing page repeats: a status chip, a column dot, a
// brand square.
//
// These live inside the product mockups, so their type comes from the APP
// scale, not the marketing one. That is deliberate: a mockup is a picture of
// the product, and a picture of the product has to be set in the product's
// own sizes, or it reads as an illustration of software rather than as the
// software.
//
// `tone` carries meaning and nothing else. Red is overdue or out of stock,
// green is closed or current, brand is a category, neutral is a filter that
// is not filtering, outline is a control, ink is the one action in the bar.
// A landing that paints a 7th thing red has to say what it means first.
// ---------------------------------------------------------------------------

export type MarketingTone = 'brand' | 'red' | 'green' | 'neutral' | 'outline' | 'ink';

export interface MarketingChipProps {
  children: ReactNode;
  /** @default "brand" */
  tone?: MarketingTone;
  className?: string;
}

const chipToneClass: Record<MarketingTone, string> = {
  brand: 'bg-marketing-brand-soft text-marketing-brand-ink',
  red: 'bg-marketing-red-soft text-marketing-red',
  green: 'bg-marketing-green-soft text-marketing-green',
  neutral: 'bg-marketing-sunk text-marketing-muted',
  // The one chip that is a control rather than a status: an edge, no fill,
  // so it reads as pressable next to the filled ones that only report.
  outline: 'gap-2 border border-marketing-line-strong text-marketing-ink',
  ink: 'bg-marketing-ink text-marketing-bg',
};

/** A status pill inside a mockup. */
export function MarketingChip({ children, tone = 'brand', className }: MarketingChipProps) {
  return (
    <span
      className={cn(
        typeClass('caption'),
        'inline-flex shrink-0 items-center rounded-marketing-chip px-[7px] py-0.5',
        chipToneClass[tone],
        className,
      )}
      style={{ fontVariationSettings: fontWeights.semibold }}
    >
      {children}
    </span>
  );
}

export interface MarketingDotProps {
  /** `brand` and `green` fill; `open` draws a ring instead, so a column that
   *  has not been started reads as empty rather than as another color.
   *  @default "brand" */
  tone?: 'brand' | 'green' | 'open';
  className?: string;
}

/** The 8px mark ahead of a board column's name. */
export function MarketingDot({ tone = 'brand', className }: MarketingDotProps) {
  return (
    <span
      aria-hidden
      className={cn(
        'size-2 shrink-0 rounded-full',
        tone === 'brand' && 'bg-marketing-brand',
        tone === 'green' && 'bg-marketing-green',
        tone === 'open' && 'border-[1.5px] border-marketing-faint',
        className,
      )}
    />
  );
}

export interface MarketingSquareProps {
  /** Edge length in px. 6 for a list bullet or an eyebrow, 8 for a mockup's
   *  workspace mark, 18 to 20 for the logo. @default 6 */
  size?: 6 | 8 | 18 | 20;
  className?: string;
}

const squareClass: Record<NonNullable<MarketingSquareProps['size']>, string> = {
  6: 'size-1.5 rounded-marketing-mark',
  8: 'size-2 rounded-marketing-mark',
  // The logo keeps a radius proportional to its size, so the mark reads as
  // the same shape at 6px and at 20px rather than as 2 different squares.
  18: 'size-[18px] rounded-[5px]',
  20: 'size-5 rounded-md',
};

/** The brand square: the logo, a list bullet, the mark on a tenant row. The
 *  page's one piece of brand geometry, at 4 sizes. */
export function MarketingSquare({ size = 6, className }: MarketingSquareProps) {
  return (
    <span aria-hidden className={cn('block shrink-0 bg-marketing-brand', squareClass[size], className)} />
  );
}

export interface MarketingAvatarProps {
  /** Initials. 2 characters; longer ones stop fitting the 24px circle. */
  children: ReactNode;
  className?: string;
}

/** Who a card is assigned to, inside a mockup. A fixed box, so its weight
 *  never reflows anything and needs no ghost span. */
export function MarketingAvatar({ children, className }: MarketingAvatarProps) {
  return (
    <span
      className={cn(
        typeClass('micro', 'compact'),
        'grid size-6 shrink-0 place-items-center rounded-full',
        'border border-marketing-line-strong bg-marketing-sunk text-marketing-ink',
        className,
      )}
      style={{ fontVariationSettings: fontWeights.semibold }}
    >
      {children}
    </span>
  );
}

export interface MarketingMeterProps {
  /** How far along, 0 to 1. */
  value: number;
  className?: string;
}

/** The 4px bar under a card in progress. Decorative: the number it stands
 *  for is always written next to it, so it carries no aria role. */
export function MarketingMeter({ value, className }: MarketingMeterProps) {
  const pct = Math.round(Math.min(Math.max(value, 0), 1) * 100);
  return (
    <div
      aria-hidden
      className={cn('h-1 overflow-hidden rounded-sm bg-marketing-sunk', className)}
    >
      <div className="h-full bg-marketing-brand" style={{ width: `${pct}%` }} />
    </div>
  );
}
