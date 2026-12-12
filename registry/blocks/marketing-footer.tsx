import type { ReactNode } from 'react';
import { MarketingSquare } from '#registry/blocks/marketing-chip';
import { UiLink } from '#registry/default/lib/ui-link';
import { fontWeights } from '#lib/font-weight';
import { marketingType } from '#registry/default/lib/marketing-type';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// The foot of a landing page: the mark and how to reach a person, then the
// site in columns, then the legal row.
//
// It sits outside the page's reveal preset on purpose. Everything above it
// arrives on scroll, which works because the reader is moving down through
// an argument; the footer is where they stop, and a footer that animates in
// as they reach for a link moves the link.
//
// Each column is its own `nav` with its own name, so a screen reader can
// skip to "Pricing" rather than walking 15 links in a row. Columns reflow on
// width, not at a breakpoint: below ~5 columns' worth of room there is one
// fewer, and the brand block stays first.
// ---------------------------------------------------------------------------

export interface MarketingFooterLink {
  label: ReactNode;
  /** A `#hash`, a `mailto:`, or an external site. Not routed. */
  href?: string;
  /** A routed destination, through UiLink. */
  to?: string;
}

export interface MarketingFooterColumn {
  /** The column's heading, and its accessible name. */
  title: string;
  links: readonly MarketingFooterLink[];
}

export interface MarketingFooterProps {
  /** The product's name. */
  brand: ReactNode;
  /** Who makes it. */
  tagline?: ReactNode;
  /** The way to reach a person, usually an address. */
  contact?: MarketingFooterLink;
  columns: readonly MarketingFooterColumn[];
  /** The copyright line. */
  copyright: ReactNode;
  /** Privacy, terms. Quieter than the columns above: nobody is looking for
   *  them unless they are looking for them. */
  legal?: readonly MarketingFooterLink[];
  className?: string;
}

function FooterLink({ link, className }: { link: MarketingFooterLink; className?: string }) {
  if (link.to) {
    return (
      <UiLink to={link.to} className={className}>
        {link.label}
      </UiLink>
    );
  }
  return (
    <a href={link.href} className={className}>
      {link.label}
    </a>
  );
}

const quietLinkClass = cn(
  marketingType('caption'),
  'text-marketing-muted transition-colors duration-80 hover:text-marketing-ink',
);

export function MarketingFooter({
  brand,
  tagline,
  contact,
  columns,
  copyright,
  legal,
  className,
}: MarketingFooterProps) {
  return (
    <footer className={cn('border-t border-marketing-line pt-14 pb-10', className)}>
      <div className="marketing-container grid gap-12">
        <div className="grid gap-8 [grid-template-columns:repeat(auto-fit,minmax(150px,1fr))]">
          <div className="grid content-start gap-2.5">
            <div
              className={cn(marketingType('body'), 'flex items-center gap-2.5')}
              style={{ fontVariationSettings: fontWeights.semibold }}
            >
              <MarketingSquare size={18} />
              {brand}
            </div>
            {tagline ? (
              <p
                className={cn(marketingType('caption'), 'm-0 text-marketing-muted')}
                style={{ fontVariationSettings: fontWeights.normal }}
              >
                {tagline}
              </p>
            ) : null}
            {contact ? (
              <FooterLink
                link={contact}
                className={cn(marketingType('caption'), 'text-marketing-brand-ink transition-colors duration-80 hover:text-marketing-ink')}
              />
            ) : null}
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="grid content-start gap-2">
              <h3
                className={cn(marketingType('micro'), 'm-0 mb-1 text-marketing-ink')}
                style={{ fontVariationSettings: fontWeights.semibold }}
              >
                {column.title}
              </h3>
              {column.links.map((link, index) => (
                // Footer links are fixed copy and never reorder.
                <FooterLink key={index} link={link} className={quietLinkClass} />
              ))}
            </nav>
          ))}
        </div>

        <div
          className={cn(marketingType('micro'), 'flex flex-wrap gap-x-6 gap-y-3 border-t border-marketing-line pt-6 text-marketing-faint')}
          style={{ fontVariationSettings: fontWeights.normal }}
        >
          <span>{copyright}</span>
          {legal?.map((link, index) => (
            // Legal links are fixed copy and never reorder.
            <FooterLink
              key={index}
              link={link}
              className="text-marketing-faint transition-colors duration-80 hover:text-marketing-ink"
            />
          ))}
        </div>
      </div>
    </footer>
  );
}
