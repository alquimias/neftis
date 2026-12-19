'use client';

import { useSize } from '#lib/size-context';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// A population pyramid: one row per age band, with one group growing to the
// left of a centre axis and another to the right, the way a census draws it.
// Bars are plain blocks scaled against the largest cell, so the block needs no
// chart library and no motion: it reports a count, it does not animate one.
//
// A cell can be withheld. Data that would single out a few people arrives as
// `value: null`, and the block says so in words ("Menos de 5") instead of
// drawing a bar, so a hidden cell is never read as a zero. The page decides
// which cells to withhold; the block only draws what it is given.
//
// Colours come from the theme chart series, so the two sides stay distinct in
// light and dark and a change of palette reaches the pyramid with the rest.
// ---------------------------------------------------------------------------

export interface PopulationPyramidCell {
  /** The count, or null when the cell is withheld. */
  value: number | null;
}

export interface PopulationPyramidRow {
  /** The age band, e.g. "25 a 34". */
  label: string;
  left: PopulationPyramidCell;
  right: PopulationPyramidCell;
}

export interface PopulationPyramidProps {
  rows: PopulationPyramidRow[];
  /** Names the group drawn to the left, e.g. "Mujeres". */
  leftLabel: string;
  /** Names the group drawn to the right, e.g. "Hombres". */
  rightLabel: string;
  /** What a withheld cell says, e.g. "Menos de 5". */
  withheldLabel: string;
  className?: string;
  /** Names the figure for assistive tech. */
  'aria-label'?: string;
}

function Half({
  cell,
  max,
  side,
  withheldLabel,
}: {
  cell: PopulationPyramidCell;
  max: number;
  side: 'left' | 'right';
  withheldLabel: string;
}) {
  const sizeClasses = useSize();
  const withheld = cell.value === null;
  const width = withheld || max === 0 ? 0 : (cell.value! / max) * 100;
  return (
    <div
      className={cn(
        'flex min-w-0 flex-1 items-center gap-2',
        side === 'left' ? 'flex-row-reverse' : 'flex-row',
      )}
    >
      <div className={cn('flex h-5 min-w-0 flex-1', side === 'left' ? 'justify-end' : 'justify-start')}>
        <div
          className={cn('h-full rounded-sm', side === 'left' ? 'bg-chart-1' : 'bg-chart-2')}
          style={{ width: `${width}%` }}
        />
      </div>
      <span className={cn('w-16 shrink-0 text-muted-foreground', sizeClasses.type.caption, side === 'left' ? 'text-right' : 'text-left')}>
        {withheld ? withheldLabel : cell.value}
      </span>
    </div>
  );
}

/** The pyramid: a header naming the two groups, then one row per age band. */
function PopulationPyramid({
  rows,
  leftLabel,
  rightLabel,
  withheldLabel,
  className,
  'aria-label': ariaLabel,
}: PopulationPyramidProps) {
  const sizeClasses = useSize();
  const max = Math.max(0, ...rows.flatMap((r) => [r.left.value ?? 0, r.right.value ?? 0]));

  return (
    <figure
      data-slot="population-pyramid"
      role="img"
      aria-label={ariaLabel}
      className={cn('flex w-full min-w-0 flex-col gap-2', className)}
    >
      <div className={cn('flex items-center gap-2 text-muted-foreground', sizeClasses.type.caption)}>
        <span className="flex-1 text-right">{leftLabel}</span>
        <span className="w-24 shrink-0" aria-hidden />
        <span className="flex-1 text-left">{rightLabel}</span>
      </div>
      {rows.map((row) => (
        <div key={row.label} className="flex items-center gap-2">
          <Half cell={row.left} max={max} side="left" withheldLabel={withheldLabel} />
          <span className={cn('w-24 shrink-0 text-center text-foreground', sizeClasses.type.caption)}>
            {row.label}
          </span>
          <Half cell={row.right} max={max} side="right" withheldLabel={withheldLabel} />
        </div>
      ))}
    </figure>
  );
}

export { PopulationPyramid };
