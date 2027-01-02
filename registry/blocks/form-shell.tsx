'use client';

import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cn } from '#lib/utils';
import { fontWeights } from '#lib/font-weight';
import { typeClass } from '#lib/size-context';
import { Card } from '#components/ui/card';
import { Skeleton } from '#components/ui/skeleton';

// ---------------------------------------------------------------------------
// FormShell is the card a long form sits in: a bordered box that takes the
// shape system's radius, with FormSection splitting it into labeled groups
// (an accent rule on the left, not a full-width divider, so sections read as
// grouped without cutting the eye across the card). FormShellSkeleton is the
// same shape with pulsing rows, so a loading form or table doesn't jump when
// the real content mounts.
// ---------------------------------------------------------------------------

/** The same border, fill and padding as a class, for a block of the page
 *  that has to match the form's card. FormShell itself renders a Card. */
const FORM_CARD_CLASS = 'border border-border bg-card p-6';

// The form carries the padding, so a caller's className still sets it. Card
// clips its content and stacks above its group's highlight; a form needs
// neither, and clipping would cut a sticky footer or a focus ring.
const SHELL_CLASS = 'z-auto overflow-visible border border-border bg-card pb-0';

/** 1 column, 2 from `md`, 3 from `xl`. `w-full` is part of it: the grid
 *  usually lands on an InputGroup, which is 288px wide on its own, and a
 *  width is the one thing a grid class cannot leave to the host. Without it
 *  the whole form sat in 288px of a full-width card. */
const FORM_GRID_CLASS = 'grid w-full gap-6 md:grid-cols-2 xl:grid-cols-3';

/** Spans every column in FORM_GRID_CLASS, for a field that needs the full
 *  row (a textarea, a file input). */
const FORM_GRID_FULL_SPAN_CLASS = 'md:col-span-2 xl:col-span-3';

type FormShellProps = ComponentPropsWithoutRef<'form'> & {
  /** Sits the form in a Card. Pass false to lay out the fields yourself.
   *  Default true. */
  card?: boolean;
  /** Classes for the box around the form, its width included. */
  containerClassName?: string;
};

function FormShell({
  card = true,
  containerClassName,
  className,
  children,
  ...formProps
}: FormShellProps) {
  const form = (
    <form noValidate {...formProps} className={cn(card && 'p-6', className)}>
      {children}
    </form>
  );
  return (
    <div className={cn('w-full min-w-0', containerClassName)}>
      {card ? <Card className={SHELL_CLASS}>{form}</Card> : form}
    </div>
  );
}

/** Loading placeholder shaped like FormShell: same border, padding and
 *  radius, pulsing rows instead of fields. Swap in while a form's initial
 *  data is still loading, so the real content doesn't change the card's
 *  size when it mounts. */
function FormShellSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <Card className={cn(SHELL_CLASS, 'gap-4 p-6')}>
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} className="h-10" />
      ))}
    </Card>
  );
}

/** Same placeholder, for a list page loading a DataTable instead of a form.
 *  Semantic alias, not a different shape: a loading card looks the same
 *  whichever one is about to render. */
function TableShellSkeleton({ rows = 4 }: { rows?: number }) {
  return <FormShellSkeleton rows={rows} />;
}

type FormSectionProps = {
  title: ReactNode;
  /** Extra text under the title, in the same column (e.g. a lock notice). */
  description?: ReactNode;
  /** Right-aligned actions next to the title (e.g. "Request signatures");
   *  switches the header to a row layout. */
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** One section of a long, multi-section form. An accent rule on the left
 *  groups the section visually without a full-width rule between sections —
 *  the field grid inside is each caller's own (FormSection only owns the
 *  header), so a section can mix FORM_GRID_CLASS with full-width fields as
 *  it needs. */
function FormSection({ title, description, actions, children, className }: FormSectionProps) {
  return (
    <section
      className={cn(
        'mb-8 border-l-2 pl-5',
        className,
      )}
      style={{ borderColor: 'color-mix(in oklab, var(--fluid-accent, #6B97FF), transparent 75%)' }}
    >
      <div
        className={cn(
          'mb-4',
          actions && 'flex flex-col gap-4 md:flex-row md:items-start md:justify-between',
        )}
      >
        <div>
          <h2
            className={cn(typeClass('title'), 'text-foreground')}
            style={{ fontVariationSettings: fontWeights.semibold }}
          >
            {title}
          </h2>
          {description}
        </div>
        {actions}
      </div>
      {children}
    </section>
  );
}

export {
  FormShell,
  FormShellSkeleton,
  FormSection,
  TableShellSkeleton,
  FORM_CARD_CLASS,
  FORM_GRID_CLASS,
  FORM_GRID_FULL_SPAN_CLASS,
};
export type { FormShellProps, FormSectionProps };
