import type { ReactNode } from 'react';
import { fontWeights } from '#lib/font-weight';
import { marketingType } from '#registry/default/lib/marketing-type';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// The questions a reader has to have answered before they will create an
// account.
//
// This is NOT the registry's Accordion, and the reason is the same one the
// marketing CTA is not the Button: the Accordion is an app control, pinned
// to the 36/28px size ladder with the system's chevron and its fluid hover
// highlight, and it is right for a settings panel. A FAQ row is a 56px
// target carrying a 17px question, read once, on a page where nothing else
// is hoverable. Restyling the Accordion into that shape would fight every
// behavior it already has.
//
// So it is built on `details` and `summary`, which is HTML and not a second
// component library. That buys 3 things no React disclosure gives for free:
// it works before hydration, Ctrl+F finds text inside a closed answer in
// Chrome, and the open state needs no component state at all.
//
// The marker is a `+` that does not rotate. Nothing else on this page
// animates on open, and a spinning glyph next to still type reads as a
// mistake.
// ---------------------------------------------------------------------------

export interface MarketingFaqItem {
  /** The question, as the reader would ask it. */
  question: ReactNode;
  /** The answer. Held to a 56ch measure, because an answer longer than a
   *  short paragraph means the question belongs on a page of its own. */
  answer: ReactNode;
  /** Open on load. At most 1, and usually none: an open row shifts every
   *  question under it. */
  defaultOpen?: boolean;
}

export interface MarketingFaqProps {
  items: readonly MarketingFaqItem[];
  className?: string;
}

export function MarketingFaq({ items, className }: MarketingFaqProps) {
  return (
    <div className={cn('border-t border-marketing-line-strong', className)}>
      {items.map((item, index) => (
        <details
          // The questions are fixed copy and never reorder, so the index is
          // a stable key. They are nodes, with no id of their own.
          key={index}
          open={item.defaultOpen}
          className="border-b border-marketing-line-strong"
        >
          <summary
            // list-none plus the marker rule below removes the native
            // triangle in every engine; without both, Safari keeps it.
            className={cn(
              marketingType('subtitle'), 'flex min-h-14 cursor-pointer list-none items-center gap-4 py-3',
              '[&::-webkit-details-marker]:hidden [&::marker]:content-none',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marketing-brand',
            )}
            style={{ fontVariationSettings: fontWeights.semibold }}
          >
            {item.question}
            <span
              aria-hidden
              className="ml-auto text-[length:var(--fs-marketing-title)] text-marketing-faint"
              style={{ fontVariationSettings: fontWeights.normal }}
            >
              +
            </span>
          </summary>
          <p
            className={cn(marketingType('body'), 'mt-0 mb-5 max-w-[56ch] text-marketing-muted')}
            style={{ fontVariationSettings: fontWeights.normal }}
          >
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
