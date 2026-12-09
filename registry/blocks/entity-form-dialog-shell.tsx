'use client';

import type { FormEvent, ReactNode } from 'react';
import { Button } from '#components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '#components/ui/dialog';
import { useIcons, type IconComponent } from '#lib/icon-context';

// ---------------------------------------------------------------------------
// The Dialog shell shared by small create/edit forms: a round icon badge
// next to the title, the caller's fields as children, and one submit button
// in the footer that reads `savingLabel` while `isSaving` is true. Built for
// the common case — one entity, a handful of fields, no multi-step flow.
// ---------------------------------------------------------------------------

interface EntityFormDialogShellProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  submitLabel: string;
  /** Replaces submitLabel on the button while the form is submitting. */
  savingLabel?: string;
  isSaving: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  children: ReactNode;
  /** Icon next to the title. Defaults to a pencil (create/edit). */
  icon?: IconComponent;
}

function EntityFormDialogShell({
  open,
  onOpenChange,
  title,
  submitLabel,
  savingLabel = 'Saving…',
  isSaving,
  onSubmit,
  children,
  icon,
}: EntityFormDialogShellProps) {
  const icons = useIcons();
  const Icon = icon ?? icons.pencil;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader className="flex-row items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-foreground">
            <Icon size={17} strokeWidth={2} />
          </span>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        <form onSubmit={onSubmit} noValidate>
          {children}

          <DialogFooter className="mt-4">
            <Button type="submit" disabled={isSaving}>
              {isSaving ? savingLabel : submitLabel}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export { EntityFormDialogShell };
export type { EntityFormDialogShellProps };
