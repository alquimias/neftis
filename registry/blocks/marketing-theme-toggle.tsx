import { useIcons } from '#lib/icon-context';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// The theme control for a landing page's top bar.
//
// It only paints. Which theme is on, how it got there, and whether the
// choice outlives the tab are the app's business, so they arrive as props,
// the same way the status bar takes a health reading it does not fetch. That
// keeps this file free of any provider: a page using the theme context, one
// using next-themes, and one with a single useState all drive the same
// button.
//
// It is a 2-state switch, even where the app holds 3 (light, dark, follow
// the system). A visitor on a landing page is not configuring anything: they
// want the page lighter or darker, now. Resolving "system" to what is
// actually on screen is the app's job, because only the app knows how it
// tracks the OS.
//
// The icon names the destination, not the state: a sun on a dark page is
// what pressing it will do, which is how every OS writes this control. The
// accessible name still says it as a sentence built from the destination's
// label, since the icon alone does not announce that it is a button that
// will change something.
// ---------------------------------------------------------------------------

export interface MarketingThemeToggleProps {
  /** Which theme is on screen right now. With a follow-the-system setting,
   *  pass the theme the system resolved to, not the setting. */
  theme: 'light' | 'dark';
  /** Called with the other theme. */
  onThemeChange: (theme: 'light' | 'dark') => void;
  /** The accessible label for the dark theme, used to build the sentence for
   *  assistive technology while the page is light.
   *  @default "Dark" */
  darkLabel?: string;
  /** The accessible label for the light theme, used to build the sentence
   *  for assistive technology while the page is dark.
   *  @default "Light" */
  lightLabel?: string;
  /** The full sentence for assistive technology, given the label of the
   *  theme the button switches to.
   *  @default (label) => `Switch to the ${label} theme` */
  describe?: (label: string) => string;
  className?: string;
}

export function MarketingThemeToggle({
  theme,
  onThemeChange,
  darkLabel = 'Dark',
  lightLabel = 'Light',
  describe = (label) => `Switch to the ${label} theme`,
  className,
}: MarketingThemeToggleProps) {
  const icons = useIcons();
  const isDark = theme === 'dark';
  const sentence = describe(isDark ? lightLabel : darkLabel);
  const Icon = isDark ? icons.sun : icons.moon;

  return (
    <button
      type="button"
      onClick={() => onThemeChange(isDark ? 'light' : 'dark')}
      aria-label={sentence}
      title={sentence}
      className={cn(
        // shrink-0: the bar is a tight row, and this button is the one that
        // would otherwise give up its width first.
        'grid aspect-square h-[var(--marketing-h-control)] shrink-0 cursor-pointer place-items-center',
        'rounded-marketing-control border border-marketing-line-strong text-marketing-muted',
        'transition-colors duration-80 hover:bg-marketing-sunk hover:text-marketing-ink',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marketing-brand',
        className,
      )}
    >
      <Icon size={16} strokeWidth={1.75} />
    </button>
  );
}
