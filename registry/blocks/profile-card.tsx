'use client';

import type { ReactNode } from 'react';
import { cn } from '#lib/utils';
import { fontWeights } from '#lib/font-weight';
import { useShape } from '#lib/shape-context';
import { typeClass, useSize } from '#lib/size-context';
import { Card } from '#components/ui/card';

// ---------------------------------------------------------------------------
// The identity card of one person: a banner tinted from the theme tokens, the
// avatar over its lower edge, the name, a row of figures, the actions and a
// free closing block. It reports only; every value arrives formatted, so the
// page keeps the data.
// ---------------------------------------------------------------------------

export interface ProfileCardStat {
  label: string;
  value: string | number;
}

export interface ProfileCardProps {
  avatar: ReactNode;
  name: string;
  subtitle?: string;
  stats?: ProfileCardStat[];
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
}

// Theme tokens only, so the banner follows light, dark and a re-seeded theme.
const BANNER_BACKGROUND =
  'linear-gradient(115deg, color-mix(in srgb, var(--fluid-accent) 55%, var(--card)), color-mix(in srgb, var(--destructive) 30%, var(--card)) 35%, color-mix(in srgb, var(--fluid-accent) 20%, var(--card)) 65%, color-mix(in srgb, var(--destructive) 20%, var(--card)))';

function ProfileCard({
  avatar,
  name,
  subtitle,
  stats,
  actions,
  children,
  className,
}: ProfileCardProps) {
  const shape = useShape();
  const sizeClasses = useSize();
  return (
    <Card
      role="complementary"
      data-slot="profile-card"
      className={cn('z-auto w-full gap-4 border border-border bg-card p-3', className)}
    >
      <div>
        <div aria-hidden className={cn('h-28', shape.bg)} style={{ background: BANNER_BACKGROUND }} />
        <div className="relative -mt-8 ml-3 w-fit rounded-full bg-card p-1">{avatar}</div>
      </div>
      <div className="flex min-w-0 flex-col px-3">
        <p
          className={cn('truncate text-foreground', typeClass('title'))}
          style={{ fontVariationSettings: fontWeights.semibold }}
        >
          {name}
        </p>
        {subtitle ? (
          <p className={cn('truncate text-muted-foreground', sizeClasses.type.body)}>{subtitle}</p>
        ) : null}
      </div>
      {stats?.length ? (
        <dl className="flex flex-wrap gap-6 px-3">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <dt className={cn('text-muted-foreground', sizeClasses.type.caption)}>
                {stat.label}
              </dt>
              <dd
                className={cn('text-foreground', typeClass('subtitle'))}
                style={{ fontVariationSettings: fontWeights.semibold }}
              >
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
      {actions ? <div className="flex flex-wrap gap-2 px-3">{actions}</div> : null}
      {children ? (
        <div className="flex min-w-0 flex-col gap-2 border-t border-border/60 px-3 pt-4 pb-1">
          {children}
        </div>
      ) : null}
    </Card>
  );
}

ProfileCard.displayName = 'ProfileCard';

export { ProfileCard };
