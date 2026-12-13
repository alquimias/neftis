'use client';

import type { ReactNode } from 'react';
import { cn } from '#lib/utils';
import { useSize } from '#lib/size-context';

// ---------------------------------------------------------------------------
// Two row families for a panel that reports instead of asking. DetailRow is a
// fact: a label and its value, one entry of a definition list. SettingRow
// pairs a label and a description with a control on the trailing edge. Both
// sit in a list that draws a hairline between its rows and none after the
// last, so a block of facts and a block of controls read as one surface.
//
// Every value arrives as a child, so a row never formats, fetches or decides
// anything. The page keeps that part.
//
// The rows take no fluid hover. A row is not one of a set of alternatives,
// only part of it is clickable, and some of those clicks (signing out,
// revoking an invite) are ones a stray pointer must never make: three of the
// cases the hover system's own skip-list names.
//
// Geometry comes from the size ladder. The ladder's row padding (8px, 6px
// compact) sits above and below, so a one-line fact row is the control height
// (8 + 20 + 8 = 36) and lines up with any control beside it, and a setting row
// is 8 + 38 + 8 = 54 around a 20px label over a 16px caption, with its control
// centred in that.
//
// The lists are containers, not viewport watchers: a row stacks its value
// under its label until the LIST itself is wide enough, so the same row works
// in a page, in a dialog and in a narrow column.
// ---------------------------------------------------------------------------

/** Both lists open the same container scope, so a row reads the width of
 *  whichever list it sits in. */
const LIST_CLASS = '@container/detail-rows flex w-full min-w-0 flex-col';

/** The hairline between rows, and the gap that opens between the label and
 *  the trailing side once the list is wide enough to put them on one line. */
const ROW_CLASS =
  'flex min-w-0 flex-col gap-1 border-b border-border/60 last:border-b-0 @md/detail-rows:flex-row @md/detail-rows:justify-between @md/detail-rows:gap-6';

export interface DetailListProps {
  children: ReactNode;
  className?: string;
}

export interface DetailRowProps {
  label: string;
  /** The value. Plain text, or text with a badge beside it: the row lays its
   *  children out on the ladder's gap and wraps them. */
  children: ReactNode;
  className?: string;
}

export interface SettingRowProps {
  label: string;
  description?: string;
  /** The control on the trailing edge. It keeps its own accessible name: the
   *  row's label is the heading of the setting, not the control's copy. */
  children: ReactNode;
  className?: string;
}

/** A definition list of facts. */
function DetailList({ children, className }: DetailListProps) {
  return (
    <dl data-slot="detail-list" className={cn(LIST_CLASS, className)}>
      {children}
    </dl>
  );
}

/** One fact: a muted label and its value, aligned to the trailing edge once
 *  the list is wide enough to hold both on a line. */
function DetailRow({ label, children, className }: DetailRowProps) {
  const sizeClasses = useSize();
  const compact = sizeClasses.variant === 'compact';

  return (
    <div
      data-slot="detail-row"
      className={cn(
        ROW_CLASS,
        compact ? 'py-1.5' : 'py-2',
        '@md/detail-rows:items-baseline',
        className,
      )}
    >
      <dt className={cn('text-muted-foreground', sizeClasses.type.body)}>{label}</dt>
      <dd
        className={cn(
          'flex min-w-0 flex-wrap items-center text-foreground @md/detail-rows:justify-end @md/detail-rows:text-right',
          sizeClasses.gap,
          sizeClasses.type.body,
        )}
      >
        {children}
      </dd>
    </div>
  );
}

/** A list of settings. */
function SettingList({ children, className }: DetailListProps) {
  return (
    <div data-slot="setting-list" className={cn(LIST_CLASS, className)}>
      {children}
    </div>
  );
}

/** One setting: its label and description on the leading edge, its control on
 *  the trailing one. */
function SettingRow({ label, description, children, className }: SettingRowProps) {
  const sizeClasses = useSize();
  const compact = sizeClasses.variant === 'compact';

  return (
    <div
      data-slot="setting-row"
      className={cn(
        ROW_CLASS,
        compact ? 'py-1.5' : 'py-2',
        '@md/detail-rows:items-center',
        className,
      )}
    >
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className={cn('text-foreground', sizeClasses.type.body)}>{label}</span>
        {description ? (
          <span className={cn('text-muted-foreground', sizeClasses.type.caption)}>
            {description}
          </span>
        ) : null}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

DetailList.displayName = 'DetailList';
DetailRow.displayName = 'DetailRow';
SettingList.displayName = 'SettingList';
SettingRow.displayName = 'SettingRow';

export { DetailList, DetailRow, SettingList, SettingRow };
