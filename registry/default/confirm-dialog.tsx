'use client';

import type { ComponentType, ReactNode } from 'react';
import { Trash2 } from 'lucide-react';
import { Button } from '#components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '#components/ui/dialog';
import type { IconComponent } from '#lib/icon-context';

// ---------------------------------------------------------------------------
// ConfirmDialog is the one shape every "are you sure" prompt needs: an icon
// in a tinted circle, a title and description, and two buttons (Cancel,
// then the destructive action). It owns none of the Dialog's open state —
// the caller's onOpenChange closes it on cancel, confirm, or outside click,
// same as a plain Dialog.
// ---------------------------------------------------------------------------

export interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description: ReactNode;
  onConfirm: () => void;
  /** Disables both buttons while the confirmed action is in flight. */
  isPending?: boolean;
  cancelLabel?: string;
  confirmLabel?: string;
  /** Extra classes for the title, e.g. to fit an inline badge. */
  titleClassName?: string;
  /** Rendered between the header and the footer, e.g. an inline error. */
  children?: ReactNode;
  /** Icon next to the title. Defaults to Trash2 for a destructive action. */
  icon?: IconComponent | ComponentType<{ size?: number; strokeWidth?: number }>;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  onConfirm,
  isPending = false,
  cancelLabel = 'Cancel',
  confirmLabel = 'Delete',
  titleClassName,
  children,
  icon: Icon = Trash2,
}: ConfirmDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false}>
        <DialogHeader className="flex-row items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-destructive-light text-destructive">
            <Icon size={17} strokeWidth={2} />
          </span>
          <div className="flex flex-col gap-1">
            <DialogTitle className={titleClassName}>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </div>
        </DialogHeader>
        {children}
        <DialogFooter className="sm:justify-end">
          <Button variant="tertiary" onClick={() => onOpenChange(false)} disabled={isPending}>
            {cancelLabel}
          </Button>
          <Button variant="destructive" onClick={onConfirm} disabled={isPending}>
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
