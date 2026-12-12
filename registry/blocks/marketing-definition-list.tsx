import type { ReactNode } from 'react';
import { fontWeights } from '#lib/font-weight';
import { marketingType } from '#registry/default/lib/marketing-type';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// A short table of claims: one word, then the thing it means.
//
// It is the densest way a landing page can make 3 promises, and it reads
// faster than 3 cards because the eye only tracks one column. Use it when
// the terms are the point ("Isolation", "Permissions", "Reports") and the
// explanations are a line each. Three to 5 rows; past that it stops being a
// summary.
//
// A real `dl` with `dt`/`dd` pairs, so the relation between the term and its
// definition survives into the accessibility tree instead of being 2 columns
// of unrelated text.
//
// The term column is narrower than the definition's (1fr to 1.4fr), and
// every row is separated by the rule above it. The last row carries one
// below too, so the list reads as closed rather than as cut off.
// ---------------------------------------------------------------------------

export interface MarketingDefinition {
  /** The term. One word where possible. */
  term: ReactNode;
  /** What it means, in one line. */
  definition: ReactNode;
}

export interface MarketingDefinitionListProps {
  items: readonly MarketingDefinition[];
  className?: string;
}

export function MarketingDefinitionList({ items, className }: MarketingDefinitionListProps) {
  return (
    <dl className={cn('m-0 grid gap-0', className)}>
      {items.map((item, index) => (
        <div
          // Fixed copy, never reordered.
          key={index}
          className={cn(
            'grid gap-4 border-t border-marketing-line-strong py-3.5',
            '[grid-template-columns:minmax(0,1fr)_minmax(0,1.4fr)]',
            index === items.length - 1 && 'border-b border-marketing-line-strong',
          )}
        >
          <dt
            className={marketingType('body-sm')}
            style={{ fontVariationSettings: fontWeights.semibold }}
          >
            {item.term}
          </dt>
          <dd
            className={cn(marketingType('body-sm'), 'm-0 text-marketing-muted')}
            style={{ fontVariationSettings: fontWeights.normal }}
          >
            {item.definition}
          </dd>
        </div>
      ))}
    </dl>
  );
}
