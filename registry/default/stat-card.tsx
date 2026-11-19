'use client';

import type { ReactNode } from 'react';
import { CardAction, CardContent, CardHeader, CardTitle } from '#components/ui/card';
import { CardBeamShell } from '#components/ui/card-beam-shell';
import { ReelCounter } from '#components/ui/reel-counter';
import { cn } from '#lib/utils';
import { fontWeights } from '#lib/font-weight';
import { typeClass } from '#lib/size-context';

// ---------------------------------------------------------------------------
// StatCard is a KPI tile: a label, a big value, an optional icon, trend and
// description. A numeric value gets the ReelCounter treatment on mount
// unless `animateValue` is off — a static label like "No data" never spins.
// ---------------------------------------------------------------------------

export interface StatCardProps {
  icon?: ReactNode;
  label: string;
  value: string | number;
  description?: string;
  trend?: ReactNode;
  className?: string;
  /** Default true. Off for a value that already animated in (re-renders,
   *  live updates) or that isn't really numeric. */
  animateValue?: boolean;
}

function hasDigits(value: string | number): boolean {
  return /\d/.test(String(value));
}

function StatCard({
  icon,
  label,
  value,
  description,
  trend,
  className,
  animateValue = true,
}: StatCardProps) {
  const animated = animateValue && hasDigits(value);

  return (
    <CardBeamShell className={className}>
      <CardHeader className="pb-2">
        <CardTitle className="text-muted-foreground">
          <span className="line-clamp-2">{label}</span>
        </CardTitle>
        {icon ? (
          <CardAction>
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-foreground">
              {icon}
            </div>
          </CardAction>
        ) : null}
      </CardHeader>
      <CardContent className="space-y-1">
        <p
          className={cn('truncate text-foreground tabular-nums', typeClass('display'))}
          style={{ fontVariationSettings: fontWeights.bold }}
        >
          {animated ? <ReelCounter text={String(value)} /> : value}
        </p>
        {description ? (
          <p className={cn('text-muted-foreground', typeClass('body'))}>{description}</p>
        ) : null}
        {trend ? (
          <div
            className={cn('pt-1 text-foreground', typeClass('body'))}
            style={{ fontVariationSettings: fontWeights.semibold }}
          >
            {trend}
          </div>
        ) : null}
      </CardContent>
    </CardBeamShell>
  );
}

StatCard.displayName = 'StatCard';

export { StatCard };
