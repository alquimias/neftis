'use client';

import type { ReactNode } from 'react';
import { cn } from '#lib/utils';
import { fontWeights } from '#lib/font-weight';
import { useShape } from '#lib/shape-context';
import { typeClass, useSize } from '#lib/size-context';
import { FieldDescription, FieldLabel, FieldTitle } from '#components/ui/field';

// ---------------------------------------------------------------------------
// The layout of an account or profile screen: one narrow column, centred. A
// header pairs a bordered icon tile with the title, sections follow, and each
// row sets its label on the leading edge and its control in a fixed column on
// the trailing one, so every field starts on the same line.
//
// The rows stack on the COLUMN's own width, not the viewport's, so the same
// screen works beside an open sidebar.
// ---------------------------------------------------------------------------

export interface SettingsPageProps {
  children: ReactNode;
  className?: string;
}

export interface SettingsHeaderProps {
  title: string;
  description?: string;
  /** The glyph inside the leading tile. Decorative. */
  icon?: ReactNode;
  /** A status on the trailing edge of the title. */
  status?: ReactNode;
}

export interface SettingsSectionProps {
  title?: string;
  children: ReactNode;
}

export interface SettingsFieldProps {
  label: string;
  /** Id of the control, so the label names it. Without it the label is text. */
  htmlFor?: string;
  description?: string;
  /** The control or value, in the trailing column. */
  children: ReactNode;
}

/** The centred column the header and sections sit in. */
function SettingsPage({ children, className }: SettingsPageProps) {
  return (
    <div
      data-slot="settings-page"
      className={cn('@container/settings mx-auto flex w-full max-w-2xl flex-col gap-10', className)}
    >
      {children}
    </div>
  );
}

/** The title block. It starts left of the rows, with the tile in the margin
 *  the rows leave, once the column is wide enough to hold both. */
function SettingsHeader({ title, description, icon, status }: SettingsHeaderProps) {
  const shape = useShape();
  return (
    <header data-slot="settings-header" className="flex items-start gap-4">
      {icon ? (
        <div
          aria-hidden
          className={cn(
            'flex size-10 shrink-0 items-center justify-center border border-border text-muted-foreground',
            shape.container,
          )}
        >
          {icon}
        </div>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1
            className={cn('text-foreground', typeClass('title'))}
            style={{ fontVariationSettings: fontWeights.semibold }}
          >
            {title}
          </h1>
          {description ? (
            <p className={cn('text-muted-foreground', typeClass('body'))}>{description}</p>
          ) : null}
        </div>
        {status}
      </div>
    </header>
  );
}

/** A run of rows, with an optional heading. */
function SettingsSection({ title, children }: SettingsSectionProps) {
  const sizeClasses = useSize();
  return (
    <section data-slot="settings-section" className="flex flex-col gap-3 @lg/settings:px-14">
      {title ? (
        <h2
          className={cn('text-foreground', sizeClasses.type.body)}
          style={{ fontVariationSettings: fontWeights.semibold }}
        >
          {title}
        </h2>
      ) : null}
      {children}
    </section>
  );
}

const LABEL_STYLE = { fontVariationSettings: fontWeights.semibold };

/** One row: the label, then the control column. */
function SettingsField({ label, htmlFor, description, children }: SettingsFieldProps) {
  return (
    <div
      data-slot="settings-field"
      className="flex min-w-0 flex-col gap-2 @lg/settings:flex-row @lg/settings:items-center @lg/settings:justify-between @lg/settings:gap-6"
    >
      <div className="flex min-w-0 flex-col">
        {htmlFor ? (
          <FieldLabel htmlFor={htmlFor} className="text-foreground" style={LABEL_STYLE}>
            {label}
          </FieldLabel>
        ) : (
          <FieldTitle style={LABEL_STYLE}>{label}</FieldTitle>
        )}
        {description ? <FieldDescription>{description}</FieldDescription> : null}
      </div>
      <div className="flex min-w-0 flex-wrap items-center gap-2 @lg/settings:w-64 @lg/settings:shrink-0 @lg/settings:justify-end">
        {children}
      </div>
    </div>
  );
}

SettingsPage.displayName = 'SettingsPage';
SettingsHeader.displayName = 'SettingsHeader';
SettingsSection.displayName = 'SettingsSection';
SettingsField.displayName = 'SettingsField';

export { SettingsPage, SettingsHeader, SettingsSection, SettingsField };
