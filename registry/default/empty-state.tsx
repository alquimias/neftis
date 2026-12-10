'use client';

import {
  CalendarX,
  FileX,
  FilterX,
  Inbox,
  Lock,
  SearchX,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '#lib/utils';
import { fontWeights } from '#lib/font-weight';
import { useShape } from '#lib/shape-context';
import { typeClass } from '#lib/size-context';
import { Button } from '#components/ui/button';
import { CreateButton } from '#components/ui/create-button';
import { UiLink } from '#registry/default/lib/ui-link';

// ---------------------------------------------------------------------------
// EmptyState is the filler for a list, table or panel with nothing in it.
// `variant` picks a line icon for the common cases (an empty table, a search
// with no hits, a filtered-away list, a locked section, a missing document,
// an empty calendar); `icon` overrides it for anything else. The action below
// the description is a create flow (`create`), a navigation (`to`), or a
// plain handler (`onClick`) — never more than one at a time.
// ---------------------------------------------------------------------------

export type EmptyStateVariant = 'table' | 'search' | 'filter' | 'permission' | 'document' | 'calendar';

const EMPTY_STATE_ICONS: Record<EmptyStateVariant, LucideIcon> = {
  table: Inbox,
  search: SearchX,
  filter: FilterX,
  permission: Lock,
  document: FileX,
  calendar: CalendarX,
};

export type EmptyStateAction =
  | { label: string; to: string; onClick?: never; create?: boolean }
  | { label: string; onClick: () => void; to?: never; create?: boolean };

export interface EmptyStateProps {
  title: string;
  description?: string;
  action?: EmptyStateAction | null;
  variant?: EmptyStateVariant;
  /** Takes over from `variant` for an icon outside the preset set. */
  icon?: LucideIcon;
  className?: string;
}

function EmptyState({
  title,
  description,
  action,
  variant = 'table',
  icon,
  className,
}: EmptyStateProps) {
  const Icon = icon ?? EMPTY_STATE_ICONS[variant];
  const shape = useShape();

  return (
    <div className={cn('border border-border bg-card p-8 text-center', shape.container, className)}>
      <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-accent text-muted-foreground">
        <Icon className="size-6" strokeWidth={1.5} aria-hidden="true" />
      </div>
      <h2
        className={cn('mb-2 text-foreground', typeClass('title'))}
        style={{ fontVariationSettings: fontWeights.semibold }}
      >
        {title}
      </h2>
      {description ? (
        <p className={cn('text-muted-foreground', typeClass('body'), action && 'mb-4')}>
          {description}
        </p>
      ) : null}
      {action ? (
        action.create ? (
          <CreateButton onClick={action.onClick} {...('to' in action ? { href: action.to } : {})}>
            {action.label}
          </CreateButton>
        ) : action.to !== undefined ? (
          <Button asChild>
            <UiLink to={action.to}>{action.label}</UiLink>
          </Button>
        ) : (
          <Button onClick={action.onClick}>{action.label}</Button>
        )
      ) : null}
    </div>
  );
}

EmptyState.displayName = 'EmptyState';

export { EmptyState };
