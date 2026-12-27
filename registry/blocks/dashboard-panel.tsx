'use client';

import type { ReactNode } from 'react';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardGroup,
  CardHeader,
  CardTitle,
} from '#components/ui/card';
import { typeClass } from '#lib/size-context';
import { cn } from '#lib/utils';
import { Progress } from '#registry/radix/progress';

// ---------------------------------------------------------------------------
// The two pieces a module dashboard repeats under its StatCards.
//
// DashboardPanel is one outlined card: what it shows, a line of context, and
// one action that leads to the page where the reader acts on it. Its hover
// highlight is off because the panel itself is not a click target.
//
// ShareList ranks parts of a whole, each with its formatted value and a bar
// for its share. The caller formats values and computes shares, so exact
// decimals never pass through this block.
// ---------------------------------------------------------------------------

export interface DashboardPanelProps {
  title: string;
  description?: string;
  /** One control on the trailing edge, usually a compact ghost Button. */
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

function DashboardPanel({ title, description, action, children, className }: DashboardPanelProps) {
  return (
    <CardGroup border="outlined" fluidHover={false} className={cn('h-full', className)}>
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          {description ? <CardDescription>{description}</CardDescription> : null}
          {action ? <CardAction>{action}</CardAction> : null}
        </CardHeader>
        <CardContent className="pb-4">{children}</CardContent>
      </Card>
    </CardGroup>
  );
}

DashboardPanel.displayName = 'DashboardPanel';

export interface ShareListItem {
  id: string;
  label: string;
  /** Already formatted for reading. */
  value: string;
  /** Percentage of the whole, 0 to 100. */
  share: number;
}

export interface ShareListProps {
  items: ShareListItem[];
  className?: string;
}

function ShareList({ items, className }: ShareListProps) {
  return (
    <ul className={cn('space-y-4', typeClass('body'), className)}>
      {items.map((item) => (
        <li key={item.id} className="space-y-2">
          <div className="flex items-baseline justify-between gap-3">
            <span className="min-w-0 truncate">{item.label}</span>
            <span className="shrink-0 tabular-nums">{item.value}</span>
          </div>
          <Progress
            value={item.share}
            size="compact"
            label={`${item.label}: ${Math.round(item.share)} %`}
          />
        </li>
      ))}
    </ul>
  );
}

ShareList.displayName = 'ShareList';

export { DashboardPanel, ShareList };
