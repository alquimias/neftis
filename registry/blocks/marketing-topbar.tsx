'use client';

import { useState, type ReactNode } from 'react';
import { MarketingCta } from '#registry/blocks/marketing-cta';
import { MarketingSquare } from '#registry/blocks/marketing-chip';
import { UiLink } from '#registry/default/lib/ui-link';
import { fontWeights } from '#lib/font-weight';
import { marketingType } from '#registry/default/lib/marketing-type';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// The bar at the top of a landing page: the mark, the sections, and the 2
// ways in.
//
// It is sticky and translucent, over the page's own background at 86% with a
// 12px blur. 86% rather than opaque because the page scrolling under a solid
// bar reads as 2 pages, and rather than 50% because at that strength an 84px
// headline passing underneath turns the nav links illegible.
//
// Below 900px the links, the quiet sign-in and the theme control collapse
// into a 44px menu button, and the panel stacks them at 16px with a rule
// between. 44px is the floor for a touch target, and it is why the button is
// bigger than the 36px controls beside it.
//
// The theme control goes into the panel rather than staying in the bar
// because of arithmetic, not taste: at 390px the mark, a theme label, a
// sign-up label and a 44px button come to more than the viewport, and a
// landing whose top bar pushes the page sideways is broken in a way no
// amount of nowrap fixes. Sign-up is what the sticky bar is for, so the
// theme control is the one that moves.
//
// The breakpoint is CSS, not JS. The mockup's own notes reach for a resize
// listener and an `isWide` state; a media query gets the same layout with no
// state, no listener, and nothing to get wrong on the first paint.
//
// Only `menuOpen` is state, because only it is a decision the reader made.
// ---------------------------------------------------------------------------

export interface MarketingNavItem {
  /** The section's name. */
  label: ReactNode;
  /** Where it goes. A `#hash` on this page, or a route. */
  href: string;
}

export interface MarketingTopbarProps {
  /** The product's name, next to the mark. */
  brand: ReactNode;
  /** Where the mark links. @default "#top" */
  brandHref?: string;
  /** Accessible name for the mark's link. */
  brandLabel?: string;
  /** The sections, in reading order. 5 at most: a 6th stops fitting beside
   *  the actions at 900px. */
  items: readonly MarketingNavItem[];
  /** The quiet way in, for someone who already has an account. Hidden with
   *  the links below 900px and repeated at the foot of the menu panel. */
  signIn?: { label: ReactNode; to?: string; href?: string };
  /** The loud way in. Stays visible at every width: it is the reason the bar
   *  is sticky. */
  signUp?: { label: ReactNode; to?: string; href?: string };
  /** The theme control, as `MarketingThemeToggle` or the app's own. Sits
   *  ahead of the 2 actions at full width, so it never separates them, and
   *  moves into the menu panel below 900px. */
  themeToggle?: ReactNode;
  /** Accessible name for the menu button. @default "Menu" */
  menuLabel?: string;
  className?: string;
}

const navLinkClass = cn(
  marketingType('caption'),
  'rounded-md px-2.5 py-2 whitespace-nowrap text-marketing-muted',
  'transition-colors duration-80 hover:bg-marketing-sunk hover:text-marketing-ink',
);

export function MarketingTopbar({
  brand,
  brandHref = '#top',
  brandLabel,
  items,
  signIn,
  signUp,
  themeToggle,
  menuLabel = 'Menu',
  className,
}: MarketingTopbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={cn(
        'sticky top-0 z-20 border-b border-marketing-line',
        'bg-[color-mix(in_oklab,var(--marketing-bg)_86%,transparent)]',
        'backdrop-blur-[12px] backdrop-saturate-[1.4]',
        className,
      )}
    >
      {/* gap-3 below 900px: with the links gone there is nothing to space
          out, and the 32px gap is exactly what tips a 390px bar over. */}
      <div className="marketing-container flex h-[var(--marketing-topbar-h)] items-center gap-3 min-[900px]:gap-8">
        <a
          href={brandHref}
          aria-label={brandLabel}
          className={cn(marketingType('body'), 'flex items-center gap-2.5 text-marketing-ink')}
          style={{ fontVariationSettings: fontWeights.semibold }}
        >
          <MarketingSquare size={20} />
          {brand}
        </a>

        <nav aria-label={menuLabel} className="hidden flex-1 gap-1 min-[900px]:flex">
          {items.map((item) => (
            <a key={item.href} href={item.href} className={navLinkClass}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <span className="hidden min-[900px]:contents">{themeToggle}</span>
          {signIn ? (
            signIn.to ? (
              <UiLink
                to={signIn.to}
                className={cn(navLinkClass, 'hidden h-9 items-center min-[900px]:flex')}
              >
                {signIn.label}
              </UiLink>
            ) : (
              <a
                href={signIn.href}
                className={cn(navLinkClass, 'hidden h-9 items-center min-[900px]:flex')}
              >
                {signIn.label}
              </a>
            )
          ) : null}
          {signUp ? (
            <MarketingCta variant="ink" size="control" to={signUp.to} href={signUp.href}>
              {signUp.label}
            </MarketingCta>
          ) : null}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuLabel}
            className={cn(
              'grid size-11 cursor-pointer place-items-center min-[900px]:hidden',
              'rounded-marketing-control border border-marketing-line-strong text-marketing-ink',
              'text-[length:var(--fs-marketing-subtitle)] transition-colors duration-80 hover:bg-marketing-sunk',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marketing-brand',
            )}
          >
            <span aria-hidden>{menuOpen ? '✕' : '≡'}</span>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          aria-label={menuLabel}
          className="grid gap-0.5 border-t border-marketing-line px-[var(--marketing-gutter)] pt-2 pb-4 min-[900px]:hidden"
        >
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className={cn(marketingType('body'), 'border-b border-marketing-line py-3 text-marketing-ink')}
              style={{ fontVariationSettings: fontWeights.normal }}
            >
              {item.label}
            </a>
          ))}
          {themeToggle ? <div className="pt-3">{themeToggle}</div> : null}
          {signIn ? (
            signIn.to ? (
              <UiLink
                to={signIn.to}
                onClick={closeMenu}
                className={cn(marketingType('body'), 'py-3 text-marketing-brand-ink')}
                style={{ fontVariationSettings: fontWeights.normal }}
              >
                {signIn.label}
              </UiLink>
            ) : (
              <a
                href={signIn.href}
                onClick={closeMenu}
                className={cn(marketingType('body'), 'py-3 text-marketing-brand-ink')}
                style={{ fontVariationSettings: fontWeights.normal }}
              >
                {signIn.label}
              </a>
            )
          ) : null}
        </nav>
      ) : null}
    </header>
  );
}
