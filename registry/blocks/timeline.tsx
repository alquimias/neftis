'use client';

import type { ReactNode } from 'react';
import { cn } from '#lib/utils';
import { useSize } from '#lib/size-context';

// ---------------------------------------------------------------------------
// A vertical record of things that happened, newest first or oldest first as
// the page orders them. Each entry has a date on the leading edge, a title, an
// optional description and an optional trailing note. A hairline joins the
// markers and stops at the last one.
//
// The list reports, so it takes no hover and no motion of its own: an entry is
// not one of a set of alternatives, and nothing in it changes state. Every
// value arrives as a child or a string, so the block never formats a date or
// fetches anything. The page keeps that part.
//
// Geometry and type come from the size ladder, like DetailRow. The marker is a
// plain dot on the border colour, with the foreground colour for the entry the
// page marks as current.
// ---------------------------------------------------------------------------

export interface TimelineProps {
  children: ReactNode;
  className?: string;
  /** Names the list for assistive tech, e.g. "Historial laboral". */
  'aria-label'?: string;
}

export interface TimelineItemProps {
  /** The date or time of the entry, already formatted. */
  date: string;
  title: string;
  description?: ReactNode;
  /** Small text under the description, such as who registered it. */
  note?: string;
  /** Marks the entry as the one in force today. */
  current?: boolean;
  className?: string;
}

/** The list that holds the entries. */
function Timeline({ children, className, 'aria-label': ariaLabel }: TimelineProps) {
  return (
    <ol
      data-slot="timeline"
      aria-label={ariaLabel}
      className={cn('flex w-full min-w-0 flex-col', className)}
    >
      {children}
    </ol>
  );
}

/** One entry: a marker on the hairline, then the date, title and detail. */
function TimelineItem({
  date,
  title,
  description,
  note,
  current = false,
  className,
}: TimelineItemProps) {
  const sizeClasses = useSize();

  return (
    <li
      data-slot="timeline-item"
      aria-current={current ? 'step' : undefined}
      className={cn('group/timeline-item relative flex min-w-0 gap-3 pb-6 last:pb-0', className)}
    >
      <span aria-hidden className="relative flex w-3 shrink-0 justify-center">
        <span className="absolute top-3 -bottom-6 w-px bg-border group-last/timeline-item:hidden" />
        <span
          className={cn(
            'relative mt-1.5 size-2 rounded-full',
            current ? 'bg-foreground' : 'bg-border',
          )}
        />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className={cn('text-muted-foreground', sizeClasses.type.caption)}>{date}</span>
        <span className={cn('text-foreground', sizeClasses.type.body)}>{title}</span>
        {description ? (
          <div className={cn('text-muted-foreground', sizeClasses.type.body)}>{description}</div>
        ) : null}
        {note ? (
          <span className={cn('text-muted-foreground', sizeClasses.type.caption)}>{note}</span>
        ) : null}
      </div>
    </li>
  );
}

Timeline.displayName = 'Timeline';
TimelineItem.displayName = 'TimelineItem';

export { Timeline, TimelineItem };
