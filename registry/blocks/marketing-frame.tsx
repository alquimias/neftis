'use client';

import { useState, type ReactNode } from 'react';
import { fontWeights } from '#lib/font-weight';
import { marketingType } from '#registry/default/lib/marketing-type';
import { cn } from '#lib/utils';
import { TableOfContents } from '#registry/default/table-of-contents';

// ---------------------------------------------------------------------------
// The framed layout: one centered column ruled on both sides, a sticky
// section index on its left, and the page's sections stacked on its right,
// each cut from the one above by a full-width rule.
//
// It is the opposite bet to the band layout of `MarketingSection`. A band
// page gives every section the whole viewport and lets backgrounds change;
// this one keeps a single measure the whole way down and lets the rules do
// the separating, so the page reads as a document with a table of contents
// beside it instead of a sequence of posters.
//
//   MarketingFrame        the column and its side rules
//   MarketingRail         the 2-column body: sticky index + sections
//   MarketingRailSection  one section of that body, ruled above
//   MarketingStatement    the large 2-tone sentence that opens the body
//   MarketingIndexRow     a category label beside a grid of short entries
//   MarketingSplit        copy on one side, the product on the other
//
// The index below 1024px disappears and the body becomes one column: a
// rail beside a phone-width column would take room from the sections for a
// navigation the top bar already provides.
//
// The index is the registry's TableOfContents (a rail of bars that opens into
// the section links on hover, with the scroll spy and gliding mark it already
// has) plus the same sections as plain text beside it, always visible. The
// text reads the component's current section instead of spying on its own.
// ---------------------------------------------------------------------------

export interface MarketingFrameProps {
  children: ReactNode;
  className?: string;
}

/** The centered column with a 1px rule down each side. */
export function MarketingFrame({ children, className }: MarketingFrameProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-[var(--marketing-page)] border-x border-marketing-line',
        className,
      )}
    >
      {children}
    </div>
  );
}

export interface MarketingRailItem {
  /** The id of the section it points at. */
  id: string;
  /** The label in the index. */
  label: ReactNode;
}

export interface MarketingRailProps {
  /** The sections the index lists, in reading order. */
  items: readonly MarketingRailItem[];
  /** Accessible name of the index. */
  label: string;
  /** The sections, as `MarketingRailSection`s. */
  children: ReactNode;
  className?: string;
}

export function MarketingRail({ items, label, children, className }: MarketingRailProps) {
  // The table of contents follows the scroll and says which section is
  // current; the text list beside it reads that, so the 2 never disagree.
  const [active, setActive] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div
      className={cn(
        'grid [grid-template-columns:minmax(0,1fr)] lg:[grid-template-columns:216px_minmax(0,1fr)]',
        className,
      )}
    >
      <aside className="hidden border-r border-marketing-line lg:block">
        <div className="sticky top-[calc(var(--marketing-topbar-h)+24px)] mt-[clamp(48px,7vw,88px)] flex items-start gap-3 pl-6">
          {/* The registry's table of contents: bars that open into the list
              on hover, with the mark gliding to the section being read. It
              finds the headings by id, so the items are the sections' ids. */}
          {/* The first bar sits 5px into the rail and the first text row's line
              is 17px into the list (6px of padding plus half a 22.5px line),
              so the rail drops 12px to put the two on the same line. */}
          <TableOfContents
            items={items}
            aria-label={label}
            onActiveChange={setActive}
            className="mt-3"
          />
          <ul className="m-0 grid list-none gap-1 p-0">
            {items.map((item) => {
              const current = item.id === active;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={current ? 'location' : undefined}
                    className={cn(
                      marketingType('body-sm'),
                      'block py-1.5 pr-4 no-underline',
                      current ? 'text-marketing-ink' : 'text-marketing-muted hover:text-marketing-ink',
                    )}
                    style={{
                      fontVariationSettings: current ? fontWeights.semibold : fontWeights.normal,
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export interface MarketingRailSectionProps {
  children: ReactNode;
  /** Anchor target, and the id the index points at. */
  id?: string;
  className?: string;
  'aria-labelledby'?: string;
  'aria-label'?: string;
  /** Drops the padding, for a section that lays out its own rows. @default false */
  flush?: boolean;
}

/** One section of the rail's body: ruled above, padded to the page's rhythm. */
export function MarketingRailSection({
  children,
  className,
  flush = false,
  ...rest
}: MarketingRailSectionProps) {
  return (
    <section
      className={cn(
        'border-t border-marketing-line first:border-t-0',
        !flush && 'px-[var(--marketing-gutter)] py-[clamp(48px,7vw,88px)]',
        className,
      )}
      {...rest}
    >
      {children}
    </section>
  );
}

export interface MarketingStatementProps {
  /** The first clause, in the ink color. */
  strong: ReactNode;
  /** The rest of the sentence, muted. */
  children: ReactNode;
  id?: string;
  className?: string;
}

/** A large sentence in 2 tones: the claim in ink, the detail in muted. The
 *  weight stays the same across both, so the split reads as color alone. */
export function MarketingStatement({ strong, children, id, className }: MarketingStatementProps) {
  return (
    <h2
      id={id}
      className={cn(marketingType('headline'), 'm-0 max-w-[24ch] text-balance', className)}
      style={{ fontVariationSettings: fontWeights.semibold }}
    >
      <span className="text-marketing-ink">{strong}</span>{' '}
      <span className="text-marketing-muted">{children}</span>
    </h2>
  );
}

export interface MarketingIndexEntry {
  title: ReactNode;
  body: ReactNode;
}

export interface MarketingIndexRowProps {
  /** The category, in the left column. */
  label: ReactNode;
  entries: readonly MarketingIndexEntry[];
  className?: string;
}

/** A category label beside a 2-column grid of short entries: a title and the
 *  line that explains it. Rows stack with a rule between them. */
export function MarketingIndexRow({ label, entries, className }: MarketingIndexRowProps) {
  return (
    <div
      className={cn(
        'grid gap-x-8 gap-y-6 border-t border-marketing-line first:border-t-0',
        'px-[var(--marketing-gutter)] py-[clamp(32px,5vw,56px)]',
        'md:[grid-template-columns:minmax(0,1fr)_minmax(0,3fr)]',
        className,
      )}
    >
      <p
        className={cn(marketingType('body-sm'), 'm-0 text-marketing-muted')}
        style={{ fontVariationSettings: fontWeights.normal }}
      >
        {label}
      </p>
      <dl className="m-0 grid gap-x-8 gap-y-8 [grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))]">
        {entries.map((entry, index) => (
          <div
            // Fixed copy, never reordered.
            key={index}
            className="grid content-start gap-1.5"
          >
            <dt
              className={marketingType('body-sm')}
              style={{ fontVariationSettings: fontWeights.semibold }}
            >
              {entry.title}
            </dt>
            <dd
              className={cn(marketingType('body-sm'), 'm-0 text-pretty text-marketing-muted')}
              style={{ fontVariationSettings: fontWeights.normal }}
            >
              {entry.body}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export interface MarketingSplitProps {
  /** The heading, set in the section's own type. */
  title: ReactNode;
  titleId?: string;
  /** The paragraph under it. */
  children: ReactNode;
  /** The link or definition list that closes the copy. */
  footer?: ReactNode;
  /** What sits opposite: the product, drawn. */
  visual: ReactNode;
  /** Which side the copy takes. @default "start" */
  copy?: 'start' | 'end';
  className?: string;
}

/** Copy on one side, the product on the other, stacked on a narrow screen
 *  with the copy first. */
export function MarketingSplit({
  title,
  titleId,
  children,
  footer,
  visual,
  copy = 'start',
  className,
}: MarketingSplitProps) {
  return (
    <div
      className={cn(
        'grid items-center gap-x-[clamp(32px,5vw,64px)] gap-y-10',
        'lg:[grid-template-columns:minmax(0,5fr)_minmax(0,7fr)]',
        className,
      )}
    >
      <div className={cn(copy === 'end' && 'lg:order-2')}>
        <h3
          id={titleId}
          className={cn(marketingType('title'), 'm-0 text-balance')}
          style={{ fontVariationSettings: fontWeights.semibold }}
        >
          {title}
        </h3>
        <p
          className={cn(marketingType('body'), 'mt-4 mb-0 text-pretty text-marketing-muted')}
          style={{ fontVariationSettings: fontWeights.normal }}
        >
          {children}
        </p>
        {footer ? <div className="mt-6">{footer}</div> : null}
      </div>
      <div className={cn('min-w-0', copy === 'end' && 'lg:order-1')}>{visual}</div>
    </div>
  );
}
