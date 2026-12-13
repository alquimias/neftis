'use client';

import { useId } from 'react';
import { Button } from '#components/ui/button';
import { DatePicker, type DatePickerPreset } from '#components/ui/date-picker';
import { Field, FieldLabel } from '#components/ui/field';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// A From/To date range for a list toolbar. State and URL persistence live in
// the caller; this is presentation only. The range is one DatePicker in range
// mode, so it is picked in the registry's own calendar: 2 months, the band
// that follows the pointer while the end is chosen, the same springs as the
// rest of the app, and the same popover on every platform.
//
// One control, so one change event: both ends arrive together. A caller that
// writes its filter to the URL builds those params in a single pass, where 2
// callbacks firing in the same tick would each write over the other's query
// string.
// ---------------------------------------------------------------------------

/** The range at the component's edge: 2 `yyyy-mm-dd` strings, the shape a
 *  filter keeps in its URL, with `""` for an end that is not set. */
interface DateRangeFilterValue {
  from: string;
  to: string;
}

/** Local calendar date (no time, no UTC shift) from `yyyy-mm-dd`. Parsed from
 *  its own digits rather than `new Date(iso)`, which reads an unqualified ISO
 *  string as UTC midnight and can land on the previous day west of
 *  Greenwich. */
function parseIsoDate(value: string): Date | undefined {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return undefined;
  const [, year, month, day] = match;
  return new Date(Number(year), Number(month) - 1, Number(day));
}

function formatIsoDate(date: Date | undefined): string {
  if (!date) return '';
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

interface DateRangeFilterProps {
  /** Start of the range as `yyyy-mm-dd`, `""` for none. */
  from: string;
  /** End of the range as `yyyy-mm-dd`, `""` for none. Both ends are
   *  inclusive. */
  to: string;
  /** Runs with both ends: on a picked range, on a preset, and with 2 empty
   *  strings when the range is cleared. */
  onChange: (range: DateRangeFilterValue) => void;
  label?: string;
  clearLabel?: string;
  /** Shown while no range is set. */
  placeholder?: string;
  /** The range can be typed as well as picked ("Nov 4 → Nov 11"). On by
   *  default: a filter's dates are often ones the person already knows, so
   *  typing them is faster than walking the calendar to them. */
  typeable?: boolean;
  /** Ranges listed beside the calendar, for the periods a list is filtered
   *  by most ("Last 7 days"). */
  presets?: DatePickerPreset[];
  /** BCP 47 locale for the dates. Default: the browser's. */
  locale?: string;
  className?: string;
}

function DateRangeFilter({
  from,
  to,
  onChange,
  label = 'Period',
  clearLabel = 'Clear range',
  placeholder,
  typeable = true,
  presets,
  locale,
  className,
}: DateRangeFilterProps) {
  // One filter row can sit beside another on the same page, so the id its
  // label points at is scoped to this instance.
  const id = useId();
  const fromDate = parseIsoDate(from);
  const toDate = parseIsoDate(to);
  // The picker only reports complete ranges, but a lone end can still arrive
  // from a URL: a start alone reads "Oct 21 →" in the trigger, an end alone
  // has no shape to draw and falls back to the placeholder. Either way the
  // filter is on, so the Clear button is there to drop it.
  const hasFilter = Boolean(fromDate || toDate);

  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      <Field orientation="horizontal" className="w-fit">
        <FieldLabel htmlFor={id}>{label}</FieldLabel>
        <DatePicker
          id={id}
          mode="range"
          value={hasFilter ? { from: fromDate, to: toDate } : undefined}
          onValueChange={(range) =>
            onChange({ from: formatIsoDate(range?.from), to: formatIsoDate(range?.to) })
          }
          placeholder={placeholder}
          typeable={typeable}
          presets={presets}
          locale={locale}
          // In typeable mode the trigger is an input, whose own label would
          // otherwise be the placeholder.
          aria-label={label}
        />
      </Field>
      {hasFilter ? (
        <Button variant="ghost" size="compact" onClick={() => onChange({ from: '', to: '' })}>
          {clearLabel}
        </Button>
      ) : null}
    </div>
  );
}

export { DateRangeFilter };
export type { DateRangeFilterProps, DateRangeFilterValue };
