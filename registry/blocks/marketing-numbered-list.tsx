import type { ReactNode } from 'react';
import { fontWeights } from '#lib/font-weight';
import { marketingType } from '#registry/default/lib/marketing-type';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// A numbered argument: the 4 things that are wrong today, or the 3 steps to
// get started.
//
// The number is monospaced and the only monospaced text on the page besides
// a PLACEHOLDER label. That is what makes 01, 02, 03 read as a sequence
// rather than as a heading: proportional digits in a sans face next to a
// 19px statement look like part of the sentence.
//
// There is no card and no bullet. Each item is separated by the rule above
// it, so a row of 4 reads as one list cut into columns instead of 4 things
// that happen to be adjacent. Which is also why the grid reflows on width:
// at 2 columns the rules still line up, and the list still reads as a list.
//
// `tone` is the whole difference between the 2 uses. A problem's number is
// faint, because the reader is meant to read the problem and not count it. A
// step's number is brand, because the count IS the message: there are only 3.
// ---------------------------------------------------------------------------

export interface MarketingNumberedItem {
  /** The number, written out: "01", not 1. Two digits, so a list of 10 does
   *  not shift its own column. */
  number: string;
  /** A step's title. Omitted, the item is a single statement and `body`
   *  carries it. */
  title?: ReactNode;
  /** The statement, or the step's explanation. */
  body: ReactNode;
}

export interface MarketingNumberedListProps {
  items: readonly MarketingNumberedItem[];
  className?: string;
  /** `problem` sets the number faint and the statement at 19px, for a list
   *  of things the reader recognizes. `step` sets the number brand and adds
   *  a title, for a list the reader is meant to follow.
   *  @default "problem" */
  tone?: 'problem' | 'step';
  /** The width below which a column reflows. @default 240 */
  min?: number;
}

export function MarketingNumberedList({
  items,
  className,
  tone = 'problem',
  min = 240,
}: MarketingNumberedListProps) {
  const step = tone === 'step';
  return (
    <ol
      className={cn('m-0 grid list-none gap-x-8 gap-y-0 p-0', className)}
      style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${min}px), 1fr))` }}
    >
      {items.map((item) => (
        <li
          key={item.number}
          className={cn(
            'grid content-start border-t border-marketing-line-strong',
            step ? 'gap-0 pt-6 pb-2' : 'gap-3.5 pt-5 pb-7',
          )}
        >
          <span
            className={cn(
              marketingType('mono'),
              step ? 'text-marketing-brand-ink' : 'text-marketing-faint',
            )}
            style={{ fontVariationSettings: fontWeights.normal }}
          >
            {item.number}
          </span>
          {item.title ? (
            <h3
              className={cn(marketingType('title-sm'), 'mt-4 mb-0')}
              style={{ fontVariationSettings: fontWeights.semibold }}
            >
              {item.title}
            </h3>
          ) : null}
          <span
            className={cn(
              'text-pretty',
              step
                ? cn(marketingType('body'), 'mt-2 text-marketing-muted')
                : marketingType('statement'),
            )}
            style={{
              fontVariationSettings: step ? fontWeights.normal : fontWeights.semibold,
            }}
          >
            {item.body}
          </span>
        </li>
      ))}
    </ol>
  );
}
