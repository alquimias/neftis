'use client';

import { cn } from '#lib/utils';
import { fontWeights } from '#lib/font-weight';
import { typeClass } from '#lib/size-context';
import { DigitPopIn } from '#components/ui/digit-pop-in';

// ---------------------------------------------------------------------------
// A vertical changelog feed for the quiet panel: a dashed rail, each entry's
// date at its left, its version popping in digit by digit, title and
// summary revealing in on scroll (reveal-scroll — see /docs/reveal). Pass it
// as `panel` on LoginPage/RegisterPage next to BrandIntro, or on its own.
// ---------------------------------------------------------------------------

const RAIL_LEFT = '4.5rem';

interface ChangelogUpdate {
  version: string;
  date: string;
  title: string;
  summary: string;
  highlights?: string[];
}

function ChangelogArticle({ update }: { update: ChangelogUpdate }) {
  const articleId = update.version.replace(/\./g, '-');
  return (
    <article id={articleId} className="relative pb-10 last:pb-2">
      <div
        className="absolute top-1.5 size-1.5 rounded-full bg-foreground ring-[3px] ring-background"
        style={{ left: RAIL_LEFT, transform: 'translateX(-50%)' }}
        aria-hidden
      />
      <time
        dateTime={update.date}
        className={cn(
          'absolute top-0.5 block w-[3.75rem] text-right text-muted-foreground',
          typeClass('caption'),
        )}
        style={{ left: 0, fontVariationSettings: fontWeights.normal }}
      >
        {update.date}
      </time>
      <div className="absolute top-2 h-px w-2.5 bg-border" style={{ left: '3.85rem' }} aria-hidden />

      <div className="reveal-scroll min-w-0" style={{ paddingLeft: `calc(${RAIL_LEFT} + 1.25rem)` }}>
        <DigitPopIn
          text={update.version}
          className="mb-2 inline-flex rounded-sm bg-accent px-2 py-0.5 text-foreground"
        />
        <h3
          className={cn(typeClass('subtitle'), 'mb-1 text-foreground')}
          style={{ fontVariationSettings: fontWeights.semibold }}
        >
          {update.title}
        </h3>
        <p className={cn(typeClass('body'), 'text-muted-foreground')}>{update.summary}</p>
        {update.highlights && update.highlights.length > 0 ? (
          <ul className={cn('mt-2 list-disc space-y-1 pl-4', typeClass('body'), 'text-muted-foreground')}>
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
  className?: string;
}

function ChangelogTimeline({ updates, className }: ChangelogTimelineProps) {
  return (
    <div className={cn('relative flex min-h-0 flex-1 flex-col', className)}>
      <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-y-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="relative py-2 pr-1">
          <div
            className="pointer-events-none absolute inset-y-0 w-px border-l border-dashed border-border"
            style={{ left: RAIL_LEFT }}
            aria-hidden
          />
          {updates.map((update) => (
            <ChangelogArticle key={update.version} update={update} />
          ))}
        </div>
      </div>
    </div>
  );
}

export { ChangelogTimeline };
export type { ChangelogTimelineProps, ChangelogUpdate };
