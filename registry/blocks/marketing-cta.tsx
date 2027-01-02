import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { UiLink } from '#registry/default/lib/ui-link';
import { fontWeights } from '#lib/font-weight';
import { marketingType } from '#registry/default/lib/marketing-type';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// The button a landing page is built around.
//
// It is not the app's Button, and the difference is the point: a control in
// the app is 36px because it sits in a row of 10 others, while this one has
// to be the only thing on the screen worth pressing. It is 48px, it carries
// the brand fill, and it is the only element on the page with a shadow that
// is not a mockup.
//
// Motion is the system's: the lift rides the moderate tier (the CTA is a big
// object, and the magnitude rule says bigger moves slower), the press and
// the color ride the fast one, because feedback to a finger has to be
// immediate. Nothing hand-timed.
//
// It renders as whatever the destination needs: `to` goes through UiLink, so
// a router-aware app routes and a plain one falls back to an anchor; `href`
// stays a real anchor, which is what a `#hash` or a `mailto:` has to be; and
// with neither, it is a button.
// ---------------------------------------------------------------------------

export interface MarketingCtaProps {
  children: ReactNode;
  className?: string;
  /** A routed destination, through UiLink. */
  to?: string;
  /** A plain anchor's destination: a `#hash` on this page, a `mailto:`, an
   *  external site. Never routed. */
  href?: string;
  /** Set when `href` leaves the site. */
  target?: string;
  rel?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  'aria-label'?: string;
  /** Weight on the page.
   *  - `brand` is the primary action, 1 per screenful.
   *  - `outline` is the alternative next to it: same size, no fill, so it
   *    reads as the second choice without being hidden.
   *  - `ink` is the foreground fill, for an action that is primary in its
   *    own block but must not compete with the page's brand CTA (the top
   *    bar, the enterprise plan).
   *  - `on-brand` and `on-brand-outline` are the pair that sits on a brand
   *    band, where a brand fill would vanish.
   *  @default "brand" */
  variant?: 'brand' | 'outline' | 'ink' | 'on-brand' | 'on-brand-outline';
  /** Height. `cta` is the page's own 48px. `plan` is 46px, for the button
   *  inside a pricing card: 2px shorter so a row of 3 never outweighs the
   *  hero's. `control` is the 36px top-bar size. @default "cta" */
  size?: 'cta' | 'plan' | 'control';
  /** Fill the width of its column. A pricing card's button does.
   *  @default false */
  block?: boolean;
}

const variantClass: Record<NonNullable<MarketingCtaProps['variant']>, string> = {
  brand:
    'bg-marketing-brand text-marketing-on-brand hover:shadow-[0_6px_18px_-8px_var(--marketing-brand)]',
  outline:
    'border border-marketing-line-strong text-marketing-ink hover:bg-marketing-sunk',
  ink: 'bg-marketing-ink text-marketing-bg',
  // On a brand band the roles invert: the ink fill becomes the loud one and
  // the outline is drawn in the band's own ink at 35%, the only strength
  // that reads as an edge on a mid-tone fill without turning into a box.
  'on-brand': 'bg-marketing-on-brand text-marketing-on-brand-invert',
  'on-brand-outline':
    'border border-[color-mix(in_oklab,var(--marketing-on-brand)_35%,transparent)] text-marketing-on-brand hover:bg-[color-mix(in_oklab,var(--marketing-on-brand)_6%,transparent)]',
};

const sizeClass: Record<NonNullable<MarketingCtaProps['size']>, string> = {
  cta: cn(marketingType('body-sm'), 'h-[var(--marketing-h-cta)] rounded-marketing-cta px-[22px]'),
  plan: cn(
    marketingType('body-sm'),
    'h-[var(--marketing-h-cta-plan)] rounded-marketing-cta px-[22px]',
  ),
  control: cn(
    marketingType('caption'),
    'h-[var(--marketing-h-control)] rounded-marketing-control px-3.5',
  ),
};

export function MarketingCta({
  children,
  className,
  to,
  href,
  target,
  rel,
  onClick,
  type = 'button',
  variant = 'brand',
  size = 'cta',
  block = false,
  ...rest
}: MarketingCtaProps) {
  const classes = cn(
    // whitespace-nowrap: the label is the button's narrowest width, so a
    // tight row wraps the buttons instead of squeezing one into 2 lines.
    'inline-flex cursor-pointer items-center justify-center whitespace-nowrap select-none',
    'transition-[transform,background-color,border-color,box-shadow,color] duration-160',
    'hover:-translate-y-px active:scale-[0.98] active:duration-80',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marketing-brand',
    sizeClass[size],
    variantClass[variant],
    block && 'w-full',
    className,
  );
  const style = { fontVariationSettings: fontWeights.semibold };

  if (to) {
    return (
      <UiLink to={to} className={classes} style={style} onClick={onClick} {...rest}>
        {children}
      </UiLink>
    );
  }
  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={classes}
        style={style}
        onClick={onClick}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <button type={type} className={classes} style={style} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}

export interface MarketingCtaRowProps {
  children: ReactNode;
  className?: string;
}

/** A row of calls to action. Wraps rather than shrinks, so a narrow screen
 *  stacks them full height instead of cramming both onto one line. */
export function MarketingCtaRow({ children, className }: MarketingCtaRowProps) {
  return <div className={cn('flex flex-wrap gap-3', className)}>{children}</div>;
}

export interface MarketingIconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Names the action: the button shows only a glyph. */
  'aria-label': string;
}

/** The square, outlined button the top bar uses for a control that is only a
 *  glyph. It stands at the top bar's control height; `size-11` makes it a
 *  touch target. */
export function MarketingIconButton({
  type = 'button',
  className,
  ...props
}: MarketingIconButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        // shrink-0: the bar is a tight row, and this button is the one that
        // would otherwise give up its width first.
        'grid size-[var(--marketing-h-control)] shrink-0 cursor-pointer place-items-center',
        'rounded-marketing-control border border-marketing-line-strong text-marketing-muted',
        'transition-colors duration-80 hover:bg-marketing-sunk hover:text-marketing-ink',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marketing-brand',
        className,
      )}
      {...props}
    />
  );
}
