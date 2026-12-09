'use client';

import { Button } from '#components/ui/button';
import { Field, FieldLabel } from '#components/ui/field';
import { inputClasses } from '#components/ui/input';
import { cn } from '#lib/utils';
import { useShape } from '#lib/shape-context';
import { useSize } from '#lib/size-context';

// ---------------------------------------------------------------------------
// A From/To date range, each end independent and inclusive. State and URL
// persistence live in the caller; this is presentation only. Native date
// inputs (not the Calendar/DatePicker popover) keep the row light for a
// list toolbar that just needs a quick range, with the OS picker on tap.
// ---------------------------------------------------------------------------

interface DateRangeFilterProps {
  from: string;
  to: string;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
  onClear: () => void;
  fromLabel?: string;
  toLabel?: string;
  clearLabel?: string;
  className?: string;
}

function DateRangeFilter({
  from,
  to,
  onFromChange,
  onToChange,
  onClear,
  fromLabel = 'From',
  toLabel = 'To',
  clearLabel = 'Clear range',
  className,
}: DateRangeFilterProps) {
  const shape = useShape();
  const sizeClasses = useSize();
  const hasFilter = Boolean(from || to);

  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      <Field orientation="horizontal" className="w-fit">
        <FieldLabel htmlFor="date-range-from">{fromLabel}</FieldLabel>
        <input
          id="date-range-from"
          type="date"
          value={from}
          max={to || undefined}
          onChange={(event) => onFromChange(event.target.value)}
          className={cn(inputClasses, shape.input, sizeClasses.control, sizeClasses.px, sizeClasses.field)}
        />
      </Field>
      <Field orientation="horizontal" className="w-fit">
        <FieldLabel htmlFor="date-range-to">{toLabel}</FieldLabel>
        <input
          id="date-range-to"
          type="date"
          value={to}
          min={from || undefined}
          onChange={(event) => onToChange(event.target.value)}
          className={cn(inputClasses, shape.input, sizeClasses.control, sizeClasses.px, sizeClasses.field)}
        />
      </Field>
      {hasFilter ? (
        <Button variant="ghost" size="compact" onClick={onClear}>
          {clearLabel}
        </Button>
      ) : null}
    </div>
  );
}

export { DateRangeFilter };
export type { DateRangeFilterProps };
