import type { ReactNode } from 'react';
import { fontWeights } from '#lib/font-weight';
import { marketingType } from '#registry/default/lib/marketing-type';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// The 2 cards a landing page repeats: the small one that names a capability,
// and the anchor that names one and then shows it.
//
// The anchor card is the page's main device for arguing: a claim in words at
// the top, and under it, on the sunk ground, a picture of the product making
// the claim true. The sunk footer is what separates the 2 registers, so the
// screenshot never reads as decoration floating in a card.
//
// Hover moves the small card 2px and turns its edge to brand. It rides the
// moderate tier, a step slower than a button's lift, because a card is the
// bigger object. The anchor card does not move: it is not a link, and a
// surface that lifts without going anywhere is a promise the page does not
// keep.
// ---------------------------------------------------------------------------

export interface MarketingCardProps {
  /** The capability's name. */
  title: ReactNode;
  /** One sentence on what it does. */
  children: ReactNode;
  className?: string;
  /** Lift and take a brand edge on hover. Set it only when the card is
   *  actually a link. @default true */
  interactive?: boolean;
}

/** One capability, in a grid of them. */
export function MarketingCard({
  title,
  children,
  className,
  interactive = true,
}: MarketingCardProps) {
  return (
    <article
      className={cn(
        'rounded-marketing-card border border-marketing-line-strong bg-marketing-surface p-6',
        interactive &&
          'transition-[transform,border-color] duration-160 hover:-translate-y-0.5 hover:border-marketing-brand',
        className,
      )}
    >
      <h3
        className={cn(marketingType('subtitle'), 'm-0')}
        style={{ fontVariationSettings: fontWeights.semibold }}
      >
        {title}
      </h3>
      <p
        className={cn(marketingType('body-sm'), 'mt-2 mb-0 text-pretty text-marketing-muted')}
        style={{ fontVariationSettings: fontWeights.normal }}
      >
        {children}
      </p>
    </article>
  );
}

export interface MarketingAnchorCardProps {
  /** The module's name. */
  title: ReactNode;
  /** The claim, in 2 sentences at most: what it does, and the one rule that
   *  makes it trustworthy. */
  description: ReactNode;
  /** The mockup that shows the claim. Sits on the sunk footer. */
  children: ReactNode;
  /** Anchor target, so the top bar can link straight at this module. */
  id?: string;
  className?: string;
  /** Center the mockup rather than letting it fill the footer. A phone-shaped
   *  mockup wants this; a table does not. @default false */
  center?: boolean;
}

/** A module, argued: the claim in words, then the product making it. */
export function MarketingAnchorCard({
  title,
  description,
  children,
  id,
  className,
  center = false,
}: MarketingAnchorCardProps) {
  return (
    <article
      id={id}
      className={cn(
        'flex flex-col overflow-hidden rounded-marketing-card',
        'border border-marketing-line-strong bg-marketing-surface',
        className,
      )}
    >
      <div className="px-7 pt-7 pb-6">
        <h3
          className={cn(marketingType('title'), 'm-0')}
          style={{ fontVariationSettings: fontWeights.semibold }}
        >
          {title}
        </h3>
        <p
          className={cn(marketingType('body'), 'mt-2.5 mb-0 max-w-[42ch] text-pretty text-marketing-muted')}
          style={{ fontVariationSettings: fontWeights.normal }}
        >
          {description}
        </p>
      </div>
      {/* mt-auto pins the footer to the bottom, so 2 anchor cards side by
          side line their mockups up even when one claim runs a line longer. */}
      <div
        className={cn(
          'mt-auto border-t border-marketing-line bg-marketing-sunk p-6',
          center && 'flex justify-center',
        )}
      >
        {children}
      </div>
    </article>
  );
}

export interface MarketingGridProps {
  children: ReactNode;
  className?: string;
  /** The width below which a column stops being a column and the grid
   *  reflows. `auto-fit` plus `min(100%, N)` means it never forces a
   *  horizontal scrollbar on a narrow screen. @default 260 */
  min?: number;
}

/** A grid that reflows on content width rather than on breakpoints: columns
 *  are as wide as they can be until one would fall under `min`, then there
 *  is one fewer. No media query, so it behaves the same in a 400px card as
 *  in a 1200px page. */
export function MarketingGrid({ children, className, min = 260 }: MarketingGridProps) {
  return (
    <div
      className={cn('grid gap-4', className)}
      style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${min}px), 1fr))` }}
    >
      {children}
    </div>
  );
}
