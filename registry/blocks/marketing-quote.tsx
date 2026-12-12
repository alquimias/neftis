import type { ReactNode } from 'react';
import { MarketingPlaceholder } from '#registry/blocks/marketing-placeholder';
import { fontWeights } from '#lib/font-weight';
import { marketingType } from '#registry/default/lib/marketing-type';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// A testimonial.
//
// The quote is the biggest text on the page after the headlines, and the
// attribution is the smallest thing under it. That ratio is the whole design:
// a reader skimming reads the sentence and nothing else, and the sentence has
// to be worth the room on its own.
//
// It is a `figure` with a `blockquote` and a `figcaption`, so the attribution
// is tied to the quote in the accessibility tree rather than just sitting
// near it.
//
// `pending` marks the quote as not yet cleared by the person who said it.
// Shipping an uncleared testimonial is the one thing a landing page must not
// do, so the state is visible in the layout instead of tracked in a ticket.
// ---------------------------------------------------------------------------

export interface MarketingQuoteProps {
  /** The sentence, with its typographic quotes. */
  children: ReactNode;
  /** Who said it. A role on a page whose quotes are not cleared yet, a name
   *  and a role once they are. */
  attribution: ReactNode;
  className?: string;
  /** The author has not authorized the quote yet. Shows the tag that says
   *  so. @default false */
  pending?: boolean;
  /** The tag's text. @default "PLACEHOLDER · PENDING APPROVAL" */
  pendingLabel?: string;
}

export function MarketingQuote({
  children,
  attribution,
  className,
  pending = false,
  pendingLabel = 'PLACEHOLDER · PENDING APPROVAL',
}: MarketingQuoteProps) {
  return (
    <figure
      className={cn(
        'm-0 flex flex-col gap-7 rounded-marketing-card p-[clamp(24px,3vw,36px)]',
        'border border-marketing-line-strong bg-marketing-surface',
        className,
      )}
    >
      {pending ? <MarketingPlaceholder variant="tag" label={pendingLabel} /> : null}
      <blockquote
        className={cn(marketingType('quote'), 'm-0 text-pretty')}
        style={{ fontVariationSettings: fontWeights.semibold }}
      >
        {children}
      </blockquote>
      {/* mt-auto: 2 quotes of different lengths still line their
          attributions up along the bottom of the row. */}
      <figcaption
        className={cn(marketingType('caption'), 'mt-auto text-marketing-muted')}
        style={{ fontVariationSettings: fontWeights.normal }}
      >
        {attribution}
      </figcaption>
    </figure>
  );
}
