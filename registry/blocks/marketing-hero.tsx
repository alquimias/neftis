import type { ReactNode } from 'react';
import { MarketingCtaRow } from '#registry/blocks/marketing-cta';
import {
  MarketingEyebrow,
  MarketingHeading,
  MarketingLead,
  MarketingNote,
} from '#registry/blocks/marketing-section';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// The top of a landing page: who it is for, what it is, the 2 ways in, and
// the product itself.
//
// It is the only section that collapses the measure into the section
// element. Two reasons, and both come from the reveal preset: the preset
// staggers the FIRST child's children, so the eyebrow, the headline, the
// lead, the buttons and the product shot have to be the section's own
// children to arrive one after another; and the hero has no background of
// its own to escape the measure with, so there is nothing to lose.
//
// The product shot is part of the hero, not a section after it. It is on
// screen at first paint, so it plays on load with the copy instead of
// waiting half-revealed for a scroll it will never get.
// ---------------------------------------------------------------------------

export interface MarketingHeroProps {
  /** Who the page is for. Carries the brand marker. */
  eyebrow: ReactNode;
  /** The headline. Rendered as the page's one `h1`. */
  title: ReactNode;
  /** The headline's size, from `MarketingHeading`. A page that frames its
   *  sections in a narrow column wants `headline`; `display` is for a hero
   *  that has the whole viewport. @default "display" */
  titleSize?: 'display' | 'xl' | 'lg' | 'default';
  /** The headline's measure in characters. @default 13 */
  titleMeasure?: number;
  /** Id for the headline, so the section can name itself by it. */
  titleId?: string;
  /** The sentence under the headline. */
  lead: ReactNode;
  /** The calls to action, as `MarketingCta`s. */
  actions?: ReactNode;
  /** The line under the buttons: the objection answered early. */
  note?: ReactNode;
  /** The product shot. */
  children?: ReactNode;
  className?: string;
}

export function MarketingHero({
  eyebrow,
  title,
  titleId,
  titleSize = 'display',
  titleMeasure = 13,
  lead,
  actions,
  note,
  children,
  className,
}: MarketingHeroProps) {
  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        'marketing-container pt-[clamp(56px,9vw,112px)] pb-[clamp(56px,8vw,96px)]',
        className,
      )}
    >
      <MarketingEyebrow marker className="mb-5">
        {eyebrow}
      </MarketingEyebrow>
      <MarketingHeading as="h1" id={titleId} size={titleSize} measure={titleMeasure}>
        {title}
      </MarketingHeading>
      <MarketingLead className="mt-7">{lead}</MarketingLead>
      {actions ? <MarketingCtaRow className="mt-9">{actions}</MarketingCtaRow> : null}
      {note ? <MarketingNote className="mt-4">{note}</MarketingNote> : null}
      {children ? <div className="mt-[clamp(48px,7vw,80px)]">{children}</div> : null}
    </section>
  );
}
