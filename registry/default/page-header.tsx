'use client';

import { Children, Fragment, isValidElement, type ReactNode } from 'react';
import { cn } from '#lib/utils';
import { fontWeights } from '#lib/font-weight';
import { typeClass } from '#lib/size-context';

// ---------------------------------------------------------------------------
// PageHeader is the title block at the top of a page: a title, an optional
// description, and a row of actions on the trailing edge. PageHeaderActions
// wraps every action child to the same 36px height, so a button next to an
// icon-button next to a select all line up regardless of their own control
// height — a Fragment among the children is flattened first, so a component
// that renders a group of actions through one still gets each wrapped.
// ---------------------------------------------------------------------------

export const PAGE_HEADER_ACTION_HEIGHT_CLASS = 'h-9';

export interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  /** `large` sets the title a step above the display role (36px), for a
   *  page whose title is a greeting rather than a label — a home screen. */
  size?: 'default' | 'large';
  className?: string;
}

interface PageHeaderActionsProps {
  children: ReactNode;
  className?: string;
}

function flattenActionChildren(children: ReactNode): ReactNode[] {
  return Children.toArray(children).flatMap((child) => {
    if (isValidElement(child) && child.type === Fragment) {
      return Children.toArray((child.props as { children?: ReactNode }).children);
    }
    return [child];
  });
}

function PageHeaderActions({ children, className }: PageHeaderActionsProps) {
  const items = flattenActionChildren(children);

  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      {items.map((child, index) => (
        <div
          key={isValidElement(child) && child.key != null ? child.key : index}
          className={cn('flex shrink-0 items-center', PAGE_HEADER_ACTION_HEIGHT_CLASS)}
        >
          {child}
        </div>
      ))}
    </div>
  );
}

function PageHeader({ title, description, actions, size = 'default', className }: PageHeaderProps) {
  return (
    <div
      data-slot="page-header"
      className={cn(
        'mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4',
        className,
      )}
    >
      <div className="min-w-0 space-y-1">
        <h1
          className={cn(
            'text-foreground',
            size === 'large' ? 'text-4xl tracking-tight' : typeClass('display'),
          )}
          style={{ fontVariationSettings: fontWeights.bold }}
        >
          {title}
        </h1>
        {description ? (
          <p className={cn('max-w-2xl text-muted-foreground', typeClass('body'))}>
            {description}
          </p>
        ) : null}
      </div>
      {actions ? <PageHeaderActions>{actions}</PageHeaderActions> : null}
    </div>
  );
}

PageHeader.displayName = 'PageHeader';
PageHeaderActions.displayName = 'PageHeaderActions';

export { PageHeader, PageHeaderActions };
