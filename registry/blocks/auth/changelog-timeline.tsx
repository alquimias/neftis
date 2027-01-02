'use client';

import type { ReactNode } from 'react';
import { cn } from '#lib/utils';
import { fontWeights } from '#lib/font-weight';
import { typeClass } from '#lib/size-context';
import { DigitPopIn } from '#components/ui/digit-pop-in';
import { useAnimateWhenVisible } from '#hooks/use-animate-when-visible';

// ---------------------------------------------------------------------------
// A vertical changelog feed for an auth screen's quiet panel: a dashed rail,
// each entry's date at its left, then its version, title and summary. An
// entry animates once, when it is first read: the version pops in digit by
// digit and the text reveals row by row. Pass it as `panel` on
// LoginPage/RegisterPage next to BrandIntro, or on its own.
//
// `tone="brand"` is the brand side of LoginScreen: the same feed painted with
// the brand colors that marketing-tokens ships.
// ---------------------------------------------------------------------------

const RAIL_LEFT = '4.5rem';

type ChangelogTone = 'default' | 'brand';

interface ChangelogUpdate {
  version: string;
  date: string;
  title: string;
  summary: string;
  highlights?: string[];
}

const semibold = { fontVariationSettings: fontWeights.semibold };

const TONES = {
  default: {
    entry: 'pb-10',
    dot: 'bg-foreground ring-background',
    date: cn('text-muted-foreground', typeClass('caption')),
    tick: 'bg-border',
    rail: 'border-border',
    version: 'bg-accent text-foreground',
    body: '',
    title: cn(typeClass('subtitle'), 'mb-1 text-foreground'),
    titleStyle: semibold,
    summary: cn(typeClass('body'), 'text-muted-foreground'),
    highlights: cn('mt-2 list-disc space-y-1 pl-4', typeClass('body'), 'text-muted-foreground'),
  },
  // The text inside takes its type from login-changelog-typography, by
  // element, so the parts carry no classes of their own.
  brand: {
    entry: 'pb-12',
    dot: 'bg-brand-soft ring-brand-ghost dark:ring-brand-black',
    date: 'text-[0.6875rem] leading-4 font-medium text-muted-foreground dark:text-brand-lavender/80',
    tick: 'bg-border/70 dark:bg-white/15',
    rail: 'border-brand-soft/40 dark:border-white/15',
    version: 'bg-brand-soft/15 text-[10px] font-bold tracking-wide text-brand-soft uppercase',
    body: 'login-changelog-typography',
    title: undefined,
    titleStyle: undefined,
    summary: undefined,
    highlights: undefined,
  },
} as const;

function ChangelogArticle({
  update,
  tone,
  subheading,
}: {
  update: ChangelogUpdate;
  tone: ChangelogTone;
  subheading?: ReactNode;
}) {
  const [articleRef, visible] = useAnimateWhenVisible<HTMLElement>();
  const styles = TONES[tone];
  return (
    <article
      ref={articleRef}
      id={update.version.replace(/\./g, '-')}
      className={cn('relative last:pb-2', styles.entry)}
    >
      <div
        className={cn('absolute top-1.5 size-1.5 rounded-full ring-[3px]', styles.dot)}
        style={{ left: RAIL_LEFT, transform: 'translateX(-50%)' }}
        aria-hidden
      />
      <time
        dateTime={update.date}
        className={cn('absolute top-0.5 left-0 block w-[3.75rem] text-right', styles.date)}
      >
        {update.date}
      </time>
      <div
        className={cn('absolute top-2 h-px w-2.5', styles.tick)}
        style={{ left: '3.85rem' }}
        aria-hidden
      />

      <div
        className={cn('min-w-0', styles.body)}
        style={{ paddingLeft: `calc(${RAIL_LEFT} + 1.25rem)` }}
      >
        <DigitPopIn
          text={update.version}
          animate={visible}
          className={cn('mb-2 inline-flex rounded-sm px-2 py-0.5', styles.version)}
        />
        <div className={visible ? 'reveal-items' : undefined}>
          <h2 className={styles.title} style={styles.titleStyle}>
            {update.title}
          </h2>
          {subheading ? <h3>{subheading}</h3> : null}
          <p className={styles.summary}>{update.summary}</p>
        </div>
        {update.highlights && update.highlights.length > 0 ? (
          <ul className={styles.highlights}>
            {update.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}

interface ChangelogTimelineProps {
  updates: ChangelogUpdate[];
  /** @default "default" */
  tone?: ChangelogTone;
  /** A line between each entry's title and its summary. */
  subheading?: ReactNode;
  className?: string;
}

function ChangelogTimeline({
  updates,
  tone = 'default',
  subheading,
  className,
}: ChangelogTimelineProps) {
  return (
    <div className={cn('relative flex min-h-0 flex-1 flex-col', className)}>
      <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-y-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="relative py-2 pr-1">
          <div
            className={cn(
              'pointer-events-none absolute inset-y-0 w-px border-l border-dashed',
              TONES[tone].rail,
            )}
            style={{ left: RAIL_LEFT }}
            aria-hidden
          />
          {updates.map((update) => (
            <ChangelogArticle
              key={update.version}
              update={update}
              tone={tone}
              subheading={subheading}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export { ChangelogTimeline };
export type { ChangelogTimelineProps, ChangelogUpdate };
