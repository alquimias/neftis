import type { ReactNode } from 'react';
import { MarketingCtaRow } from '#registry/blocks/marketing-cta';
import { fontWeights } from '#lib/font-weight';
import { marketingType } from '#registry/default/lib/marketing-type';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// The last thing on the page: the ask, on a brand field.
//
// Everything above it is on the page's own ground, so the one place the
// brand fills a whole block is the place the reader is meant to act. It is
// the page's only large color field, which is what makes it the end of the
// argument rather than another section.
//
// Its ink is the dark one in BOTH themes, not the theme's foreground. The
// brand fill is the same color in light and dark, so a label that flipped
// with the theme would turn the block into 2 different designs, and dark
// text on --brand-soft is the pair that holds AA either way.
//
// It is 18px round, the roundest shape on the page: the shape ladder goes by
// size, and this is the widest single surface.
// ---------------------------------------------------------------------------

export interface MarketingClosingProps {
  /** The ask, as a heading. The biggest text on the page after the hero's. */
  title: ReactNode;
  /** Id for the heading, so the section can name itself by it. */
  titleId?: string;
  /** One sentence naming the first thing they will do. */
  children: ReactNode;
  /** The calls to action, as `MarketingCta`s with `on-brand` variants. */
  actions?: ReactNode;
  /** The way to reach a person instead, under the buttons. */
  footnote?: ReactNode;
  className?: string;
}

export function MarketingClosing({
  title,
  titleId,
  children,
  actions,
  footnote,
  className,
}: MarketingClosingProps) {
  return (
    <div
      className={cn(
        'rounded-marketing-band bg-marketing-brand text-marketing-on-brand',
        'px-[clamp(24px,6vw,72px)] py-[clamp(40px,7vw,88px)]',
        className,
      )}
    >
      <h2
        id={titleId}
        className={cn(marketingType('headline-xl'), 'm-0 max-w-[14ch] text-balance')}
        style={{ fontVariationSettings: fontWeights.semibold }}
      >
        {title}
      </h2>
      <p
        className={cn(marketingType('lead'), 'mt-5 mb-0 max-w-[36em]')}
        style={{ fontVariationSettings: fontWeights.normal }}
      >
        {children}
      </p>
      {actions ? <MarketingCtaRow className="mt-9">{actions}</MarketingCtaRow> : null}
      {footnote ? (
        <p
          className={cn(marketingType('caption'), 'mt-4 mb-0')}
          style={{ fontVariationSettings: fontWeights.normal }}
        >
          {footnote}
        </p>
      ) : null}
    </div>
  );
}
