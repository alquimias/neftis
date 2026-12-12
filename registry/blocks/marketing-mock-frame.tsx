import type { ReactNode } from 'react';
import { typeClass } from '#lib/size-context';
import { fontWeights } from '#lib/font-weight';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// The frame a landing page draws the product inside, and the rows and tiles
// that go in it.
//
// A screenshot ages the day the UI changes and renders blurry on a retina
// screen the day after. These draw the product in the product's own
// components instead: real type, real tokens, real spacing, so a mockup
// looks right at every density and follows the theme into dark mode.
//
// Which is why every size in here comes from the APP type scale, not the
// marketing one. A picture of the product has to be set in the product's
// sizes, or it reads as an illustration of software rather than as the
// software. The marketing scale stops at the frame's edge.
//
// Each frame takes `role="img"` and a label. The text inside is illustrative
// (Client A, 14 of 22 signatures), so a screen reader gets one sentence
// describing what the picture shows rather than 40 fragments of fake data.
// Pass a label that says what the reader would see, not what the component
// is: "Findings board by status: To do 8, In progress 3, Closed 12".
//
// A frame never scrolls the page. A board 3 columns wide and a table 4
// columns wide both scroll INSIDE themselves on a narrow screen, through
// MarketingMockScroll, so the page itself never overflows sideways.
// ---------------------------------------------------------------------------

export interface MarketingMockFrameProps {
  children: ReactNode;
  /** What the picture shows, as a sentence. Required: the frame is an image
   *  to assistive technology, and an unlabeled image is a dead end. */
  label: string;
  className?: string;
  /** Shape and size.
   *  - `card` is the page's own 14px radius, for a frame that fills its
   *    column (the hero's board, a tenant switcher).
   *  - `panel` is 12px, for a frame nested inside a card's sunk footer.
   *  - `phone` is 18px and 340px wide at most, for a handheld.
   *  @default "card" */
  variant?: 'card' | 'panel' | 'phone';
}

const frameVariantClass: Record<NonNullable<MarketingMockFrameProps['variant']>, string> = {
  card: 'rounded-marketing-card',
  panel: 'rounded-xl',
  phone: 'w-full max-w-[340px] rounded-marketing-band',
};

export function MarketingMockFrame({
  children,
  label,
  className,
  variant = 'card',
}: MarketingMockFrameProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        typeClass('body'),
        'overflow-hidden border border-marketing-line-strong bg-marketing-surface shadow-marketing',
        frameVariantClass[variant],
        className,
      )}
    >
      {children}
    </div>
  );
}

export interface MarketingMockBarProps {
  children: ReactNode;
  className?: string;
  /** Where the rule goes. `bottom` is a header, `top` is a footer.
   *  @default "bottom" */
  rule?: 'bottom' | 'top' | 'none';
  /** Tint the bar with the brand wash. A footer stating what just happened
   *  (an entry signed, a delivery recorded) uses it: the one line in the
   *  frame that is an event rather than a state. @default false */
  accent?: boolean;
}

/** A frame's header or footer: the chrome around the content. */
export function MarketingMockBar({
  children,
  className,
  rule = 'bottom',
  accent = false,
}: MarketingMockBarProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-3 px-4 py-3',
        rule === 'bottom' && 'border-b border-marketing-line',
        rule === 'top' && 'border-t border-marketing-line',
        accent && 'bg-marketing-brand-soft text-marketing-ink',
        className,
      )}
    >
      {children}
    </div>
  );
}

export interface MarketingMockScrollProps {
  children: ReactNode;
  /** The width the content needs to be legible. Below it the frame scrolls
   *  sideways rather than squeezing the columns, and the page does not. */
  minWidth: number;
  className?: string;
  /** Sink the scrolling area, so the tiles in it read as sitting in a well.
   *  A board does; a table does not. @default false */
  sunk?: boolean;
}

/** The scrolling middle of a frame: the part that keeps its own width on a
 *  phone instead of handing the overflow to the page. */
export function MarketingMockScroll({
  children,
  minWidth,
  className,
  sunk = false,
}: MarketingMockScrollProps) {
  return (
    <div className={cn('overflow-x-auto', sunk && 'bg-marketing-sunk')}>
      <div className={className} style={{ minWidth: `${minWidth}px` }}>
        {children}
      </div>
    </div>
  );
}

export interface MarketingMockTileProps {
  children: ReactNode;
  className?: string;
  /** Lift on hover. A card in an open column does, because in the product it
   *  is draggable; a closed one does not. @default false */
  interactive?: boolean;
}

/** One card inside a board column. */
export function MarketingMockTile({
  children,
  className,
  interactive = false,
}: MarketingMockTileProps) {
  return (
    <div
      className={cn(
        'grid gap-2.5 rounded-marketing-tile border border-marketing-line bg-marketing-surface p-3',
        interactive &&
          'transition-[transform,border-color] duration-160 hover:-translate-y-0.5 hover:border-marketing-line-strong',
        className,
      )}
    >
      {children}
    </div>
  );
}

export interface MarketingMockRowProps {
  children: ReactNode;
  className?: string;
  /** Wash the row. `red` is the failing item in a checklist, `selected` the
   *  one currently chosen. @default "none" */
  tone?: 'none' | 'red' | 'selected';
  /** @default true */
  rule?: boolean;
}

/** One row of a list inside a frame: a checklist item, a tenant. */
export function MarketingMockRow({
  children,
  className,
  tone = 'none',
  rule = true,
}: MarketingMockRowProps) {
  return (
    <div
      className={cn(
        'px-4 py-[11px]',
        rule && 'border-b border-marketing-line',
        tone === 'red' && 'bg-marketing-red-soft',
        tone === 'selected' && 'bg-marketing-brand-soft',
        className,
      )}
    >
      {children}
    </div>
  );
}

export interface MarketingMockColumnProps {
  /** The column's name. */
  title: ReactNode;
  /** How many items are in it, including the ones not drawn. */
  count: ReactNode;
  /** The mark ahead of the name, a `MarketingDot`. */
  marker: ReactNode;
  children: ReactNode;
  /** The line that stands for the items not drawn: "+ 5 more". A board with
   *  8 items in a column shows 3, and saying so is what keeps the mockup
   *  honest about being a mockup. */
  more?: ReactNode;
  className?: string;
}

/** One column of a board: its header, its cards, and a count of the cards
 *  not shown. */
export function MarketingMockColumn({
  title,
  count,
  marker,
  children,
  more,
  className,
}: MarketingMockColumnProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div
        className={cn(typeClass('body'), 'flex items-center gap-2 px-1 pt-0.5 pb-1.5')}
        style={{ fontVariationSettings: fontWeights.semibold }}
      >
        {marker}
        {title}
        <span
          className="text-marketing-faint"
          style={{ fontVariationSettings: fontWeights.normal }}
        >
          {count}
        </span>
      </div>
      {children}
      {more ? (
        <div
          className={cn(typeClass('caption'), 'p-1 text-marketing-faint')}
          style={{ fontVariationSettings: fontWeights.normal }}
        >
          {more}
        </div>
      ) : null}
    </div>
  );
}

export interface MarketingMockBoardProps {
  children: ReactNode;
  /** How many columns. @default 3 */
  columns?: number;
  /** The width below which the board scrolls inside its frame. @default 812 */
  minWidth?: number;
}

/** A board's columns, on the sunk ground, scrolling inside the frame. */
export function MarketingMockBoard({
  children,
  columns = 3,
  minWidth = 812,
}: MarketingMockBoardProps) {
  return (
    <MarketingMockScroll sunk minWidth={minWidth} className="grid gap-3 p-4">
      <div
        className="grid gap-3"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(260px, 1fr))` }}
      >
        {children}
      </div>
    </MarketingMockScroll>
  );
}
