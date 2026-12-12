// The marketing type scale as class strings, the counterpart to
// `typeClass` for the app scale.
//
// The `text-marketing-<role>` utilities the theme ships are the plain-CSS
// way to size marketing text, and they are correct in a `class` attribute.
// They are NOT safe inside `cn()`: stock tailwind-merge sorts `text-*` into
// one group and cannot tell `text-marketing-caption` (a size) from
// `text-marketing-faint` (a color), so whichever comes last wins and the
// other is dropped. An eyebrow written as
// `cn('text-marketing-caption', 'text-marketing-brand-ink')` loses its size
// and renders at whatever it inherits.
//
// So anything composed with `cn()` uses `marketingType()` instead. Arbitrary
// values with an explicit `length:` hint read unambiguously as font-size,
// line-height and tracking, which is the same fix `lib/type-scale.ts` makes
// for the app roles.
//
// Each role carries its tracking as well as its size and leading: display
// type needs negative tracking to stay a word rather than a row of letters,
// and body type needs none, so the 3 always travel together.
//
// Literal strings on purpose: Tailwind only generates a class it can read in
// the source, so a template literal would emit nothing.

export type MarketingTypeRole =
  | 'display'
  | 'headline-xl'
  | 'headline-lg'
  | 'headline'
  | 'quote'
  | 'lead'
  | 'price'
  | 'title'
  | 'title-sm'
  | 'statement'
  | 'subtitle'
  | 'body'
  | 'body-sm'
  | 'caption'
  | 'micro'
  | 'mono'
  | 'mono-sm';

const marketingTypeClasses: Record<MarketingTypeRole, string> = {
  display:
    'text-[length:var(--fs-marketing-display)] leading-[var(--lh-marketing-display)] tracking-[var(--ls-marketing-display)]',
  'headline-xl':
    'text-[length:var(--fs-marketing-headline-xl)] leading-[var(--lh-marketing-headline-xl)] tracking-[var(--ls-marketing-headline-xl)]',
  'headline-lg':
    'text-[length:var(--fs-marketing-headline-lg)] leading-[var(--lh-marketing-headline-lg)] tracking-[var(--ls-marketing-headline-lg)]',
  headline:
    'text-[length:var(--fs-marketing-headline)] leading-[var(--lh-marketing-headline)] tracking-[var(--ls-marketing-headline)]',
  quote:
    'text-[length:var(--fs-marketing-quote)] leading-[var(--lh-marketing-quote)] tracking-[var(--ls-marketing-quote)]',
  lead: 'text-[length:var(--fs-marketing-lead)] leading-[var(--lh-marketing-lead)] tracking-[var(--ls-marketing-lead)]',
  price:
    'text-[length:var(--fs-marketing-price)] leading-[var(--lh-marketing-price)] tracking-[var(--ls-marketing-price)]',
  title:
    'text-[length:var(--fs-marketing-title)] leading-[var(--lh-marketing-title)] tracking-[var(--ls-marketing-title)]',
  'title-sm':
    'text-[length:var(--fs-marketing-title-sm)] leading-[var(--lh-marketing-title-sm)] tracking-[var(--ls-marketing-title-sm)]',
  statement:
    'text-[length:var(--fs-marketing-statement)] leading-[var(--lh-marketing-statement)] tracking-[var(--ls-marketing-statement)]',
  subtitle:
    'text-[length:var(--fs-marketing-subtitle)] leading-[var(--lh-marketing-subtitle)] tracking-[var(--ls-marketing-subtitle)]',
  body: 'text-[length:var(--fs-marketing-body)] leading-[var(--lh-marketing-body)] tracking-[var(--ls-marketing-body)]',
  'body-sm':
    'text-[length:var(--fs-marketing-body-sm)] leading-[var(--lh-marketing-body-sm)] tracking-[var(--ls-marketing-body-sm)]',
  caption:
    'text-[length:var(--fs-marketing-caption)] leading-[var(--lh-marketing-caption)] tracking-[var(--ls-marketing-caption)]',
  micro:
    'text-[length:var(--fs-marketing-micro)] leading-[var(--lh-marketing-micro)] tracking-[var(--ls-marketing-micro)]',
  // The 2 monospaced roles also set the family: numbering and PLACEHOLDER
  // labels are the only text on a landing that leaves the sans face.
  mono: 'font-[family-name:var(--font-marketing-mono)] text-[length:var(--fs-marketing-mono)] leading-[var(--lh-marketing-mono)] tracking-[var(--ls-marketing-mono)]',
  'mono-sm':
    'font-[family-name:var(--font-marketing-mono)] text-[length:var(--fs-marketing-mono-sm)] leading-[var(--lh-marketing-mono-sm)] tracking-[var(--ls-marketing-mono-sm)]',
};

/** The size, leading and tracking of one marketing role, safe inside `cn()`. */
export function marketingType(role: MarketingTypeRole): string {
  return marketingTypeClasses[role];
}

export { marketingTypeClasses };
