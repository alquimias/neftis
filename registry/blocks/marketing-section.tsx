import type { ReactNode } from 'react';
import { fontWeights } from '#lib/font-weight';
import { marketingType } from '#registry/default/lib/marketing-type';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// The frame every section of a landing page is built on, and the 4 pieces of
// type that open one.
//
// A landing is a stack of full-width bands over a 1200px measure, so the
// section and the measure are 2 different elements: the section owns the
// ground and the rules that cross the whole viewport, the container owns the
// column the reader's eye tracks. A band with a background of its own (the
// sunk one) needs both; a plain section can collapse them, and the hero does.
//
// Nothing here animates. A section arrives through the theme's reveal
// classes, which the page's container turns on: `.reveal-landing-subtle` on
// the element holding these sections, `.reveal-scroll` on anything deeper
// that should arrive as a section of its own.
// ---------------------------------------------------------------------------

export interface MarketingSectionProps {
  children: ReactNode;
  /** Anchor target, for the top bar's links. */
  id?: string;
  className?: string;
  /** Names the section by its heading's id, for assistive technology. */
  'aria-labelledby'?: string;
  /** Names the section outright, when it has no heading. */
  'aria-label'?: string;
  /** The ground. `sunk` paints the full viewport width, so it reads as a
   *  band cut out of the page, and brings its own rule above and below.
   *  @default "page" */
  tone?: 'page' | 'sunk';
  /** A 1px rule across the full width. Ignored on a `sunk` section, which
   *  always carries both. @default "none" */
  rule?: 'none' | 'top' | 'bottom' | 'both';
  /** Vertical room. `section` is the full rhythm. `continued` drops the top
   *  half, so the section reads as the second half of the one above it
   *  instead of a new subject. `strip` is the short band a row of logos
   *  sits in. @default "section" */
  space?: 'section' | 'continued' | 'strip';
}

const spaceClass: Record<NonNullable<MarketingSectionProps['space']>, string> = {
  section: 'marketing-section',
  continued: 'pb-[var(--marketing-section-y)]',
  strip: 'py-8',
};

export function MarketingSection({
  children,
  className,
  tone = 'page',
  rule = 'none',
  space = 'section',
  ...rest
}: MarketingSectionProps) {
  const sunk = tone === 'sunk';
  const edges = sunk ? 'both' : rule;
  return (
    <section
      className={cn(
        spaceClass[space],
        sunk && 'bg-marketing-sunk',
        (edges === 'top' || edges === 'both') && 'border-t border-marketing-line',
        (edges === 'bottom' || edges === 'both') && 'border-b border-marketing-line',
        className,
      )}
      {...rest}
    >
      {children}
    </section>
  );
}

export interface MarketingContainerProps {
  children: ReactNode;
  className?: string;
}

/** The 1200px measure with the page's gutter. Everything a reader reads sits
 *  in one of these; only a background escapes it. */
export function MarketingContainer({ children, className }: MarketingContainerProps) {
  return <div className={cn('marketing-container', className)}>{children}</div>;
}

export interface MarketingEyebrowProps {
  children: ReactNode;
  className?: string;
  /** A 6px brand square ahead of the label. The hero wears it, so the first
   *  line of the page carries the brand's color before the headline does;
   *  section eyebrows go without, or the page starts to look bulleted.
   *  @default false */
  marker?: boolean;
}

/** The line above a heading that says which part of the argument this is. It
 *  is the one place the brand appears as text, and it stays at the body
 *  weight: a heading is distinguished by size, never by color. */
export function MarketingEyebrow({ children, className, marker = false }: MarketingEyebrowProps) {
  return (
    <p
      className={cn(
        marketingType('caption'), 'm-0 text-marketing-brand-ink',
        marker && 'flex items-center gap-2.5',
        className,
      )}
      style={{ fontVariationSettings: fontWeights.normal }}
    >
      {marker ? (
        <>
          <span aria-hidden className="size-1.5 rounded-marketing-mark bg-marketing-brand" />
          {children}
        </>
      ) : (
        children
      )}
    </p>
  );
}

export interface MarketingHeadingProps {
  children: ReactNode;
  id?: string;
  className?: string;
  /** Which heading element to render. The page has exactly 1 `h1`, and it is
   *  the hero's. @default "h2" */
  as?: 'h1' | 'h2';
  /** Size. `display` is the hero's. `xl` is the closing band's, the one
   *  place a heading outgrows a section heading, because it is the last
   *  thing on the page. `lg` is for a section that carries the argument
   *  rather than labels a list. @default "default" */
  size?: 'display' | 'xl' | 'lg' | 'default';
  /** Measure in characters. A headline is set to a measure, not to a width:
   *  at 84px a line that runs past ~13 characters stops reading as a
   *  phrase. @default 18 */
  measure?: number;
}

const headingSizeClass: Record<NonNullable<MarketingHeadingProps['size']>, string> = {
  display: marketingType('display'),
  xl: marketingType('headline-xl'),
  lg: marketingType('headline-lg'),
  default: marketingType('headline'),
};

/** A section's heading. Balanced and held to a measure, so it breaks into
 *  even lines at every viewport instead of leaving one word alone. */
export function MarketingHeading({
  children,
  className,
  as: Tag = 'h2',
  size = 'default',
  measure = 18,
  ...rest
}: MarketingHeadingProps) {
  return (
    <Tag
      className={cn(headingSizeClass[size], 'm-0 text-balance', className)}
      style={{
        fontVariationSettings: fontWeights.semibold,
        maxWidth: `${measure}ch`,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export interface MarketingLeadProps {
  children: ReactNode;
  className?: string;
  /** `lead` is the sentence under the hero's headline. `body` is the one
   *  under a section heading, a step down. @default "lead" */
  size?: 'lead' | 'body';
}

/** The sentence that follows a heading. Muted, and set to a wide measure:
 *  it is read once, in full, before the reader decides to keep going. */
export function MarketingLead({ children, className, size = 'lead' }: MarketingLeadProps) {
  return (
    <p
      className={cn(
        size === 'lead' ? marketingType('lead') : marketingType('body'),
        'm-0 max-w-[40em] text-pretty text-marketing-muted',
        className,
      )}
      style={{ fontVariationSettings: fontWeights.normal }}
    >
      {children}
    </p>
  );
}

export interface MarketingNoteProps {
  children: ReactNode;
  className?: string;
}

/** The small print under a call to action or a price table: the objection
 *  the reader is about to raise, answered before they raise it. */
export function MarketingNote({ children, className }: MarketingNoteProps) {
  return (
    <p
      className={cn(marketingType('caption'), 'm-0 text-marketing-faint', className)}
      style={{ fontVariationSettings: fontWeights.normal }}
    >
      {children}
    </p>
  );
}
