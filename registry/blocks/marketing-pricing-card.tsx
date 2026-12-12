import type { ReactNode } from 'react';
import { MarketingPlaceholder } from '#registry/blocks/marketing-placeholder';
import { MarketingSquare } from '#registry/blocks/marketing-chip';
import { fontWeights } from '#lib/font-weight';
import { marketingType } from '#registry/default/lib/marketing-type';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// One plan in a row of them.
//
// The card is a fixed reading order, top to bottom: who it is for, what it
// costs, what is in it, how to start. Every card in the row repeats that
// order, which is what lets someone compare 3 plans by scanning across
// rather than reading each one.
//
// `featured` is the recommendation, and it is made of 3 things at once: a
// 1.5px brand edge, a 4px brand wash ringing it, and a chip naming it. One
// alone reads as an accident; all 3 read as a choice. There is exactly 1 per
// row.
//
// The price can be a placeholder. A pre-launch page that invents a number
// has to walk it back on the first sales call, so `priceNote` carries a
// PLACEHOLDER tag until the number is real, and `price` says "$ —".
// ---------------------------------------------------------------------------

export interface MarketingPricingCardProps {
  /** The plan's name. */
  name: ReactNode;
  /** Who it is for, in one sentence. */
  description: ReactNode;
  /** The amount. "$ —" while it is unset. */
  price: ReactNode;
  /** What the amount buys: "/ month". */
  period: ReactNode;
  /** A tag at the end of the price row. A PLACEHOLDER tag while the number
   *  is unset, the currency once it is real. */
  priceNote?: string;
  /** What is in the plan. Each line is one capability, never a feature
   *  list's worth of them. */
  features: readonly ReactNode[];
  /** The plan's call to action, a `MarketingCta` with `size="plan"` and
   *  `block`. */
  action: ReactNode;
  className?: string;
  /** The recommended plan. 1 per row. @default false */
  featured?: boolean;
  /** The chip on the featured card. @default "Most chosen" */
  featuredLabel?: ReactNode;
}

export function MarketingPricingCard({
  name,
  description,
  price,
  period,
  priceNote,
  features,
  action,
  className,
  featured = false,
  featuredLabel = 'Most chosen',
}: MarketingPricingCardProps) {
  return (
    <article
      className={cn(
        'flex flex-col gap-5 rounded-marketing-card bg-marketing-surface p-7',
        featured
          ? 'border-[1.5px] border-marketing-brand shadow-[0_0_0_4px_var(--marketing-brand-soft)]'
          : 'border border-marketing-line-strong',
        className,
      )}
    >
      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <h3
            className={cn(marketingType('title-sm'), 'm-0')}
            style={{ fontVariationSettings: fontWeights.semibold }}
          >
            {name}
          </h3>
          {featured ? (
            <span
              className={cn(marketingType('micro'), 'rounded-md bg-marketing-brand px-2 py-[3px] text-marketing-on-brand')}
              style={{ fontVariationSettings: fontWeights.semibold }}
            >
              {featuredLabel}
            </span>
          ) : null}
        </div>
        <p
          className={cn(marketingType('body-sm'), 'mt-1.5 mb-0 text-marketing-muted')}
          style={{ fontVariationSettings: fontWeights.normal }}
        >
          {description}
        </p>
      </div>

      {/* items-baseline: the amount and the period sit on one baseline, so
          "$ 79" and "/ month" read as a single phrase at any size. */}
      <div className="flex items-baseline gap-2">
        <span
          className={marketingType('price')}
          style={{ fontVariationSettings: fontWeights.semibold }}
        >
          {price}
        </span>
        <span
          className={cn(marketingType('caption'), 'text-marketing-faint')}
          style={{ fontVariationSettings: fontWeights.normal }}
        >
          {period}
        </span>
        {priceNote ? (
          <MarketingPlaceholder variant="tag" label={priceNote} className="ml-auto" />
        ) : null}
      </div>

      <ul
        className={cn(marketingType('body-sm'), 'm-0 grid list-none gap-2.5 border-t border-marketing-line p-0 pt-5')}
        style={{ fontVariationSettings: fontWeights.normal }}
      >
        {features.map((feature, index) => (
          // The features of one plan never reorder, so the index is a stable
          // key. They are plain nodes, with no id of their own to use.
          <li key={index} className="flex items-baseline gap-2.5">
            {/* -translate-y-0.5 lands the square on the x-height of the
                line's first word rather than on its baseline. */}
            <MarketingSquare size={6} className="-translate-y-0.5" />
            {feature}
          </li>
        ))}
      </ul>

      {/* mt-auto: 3 cards with different feature counts still line their
          buttons up along the bottom of the row. */}
      <div className="mt-auto">{action}</div>
    </article>
  );
}
