import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const confirmDialogProps: PropDef[] = [
  {
    name: 'open',
    type: 'boolean',
    description: 'Whether the dialog is open. Owned by the caller, same as a plain Dialog.',
  },
  {
    name: 'onOpenChange',
    type: '(open: boolean) => void',
    description: 'Called on cancel, confirm, Esc, or an outside click.',
  },
  { name: 'title', type: 'ReactNode', description: 'The DialogTitle content.' },
  { name: 'description', type: 'ReactNode', description: 'The DialogDescription content.' },
  {
    name: 'onConfirm',
    type: '() => void',
    description: "Called by the confirm button. Doesn't close the dialog itself — close it from here, or leave it open and let isPending show the wait.",
  },
  {
    name: 'isPending',
    type: 'boolean',
    default: 'false',
    description: 'Disables both buttons while the confirmed action is in flight.',
  },
  { name: 'cancelLabel', type: 'string', default: '"Cancel"', description: 'Label for the cancel button.' },
  {
    name: 'confirmLabel',
    type: 'string',
    default: '"Delete"',
    description: 'Label for the destructive button.',
  },
  {
    name: 'titleClassName',
    type: 'string',
    description: 'Extra classes for the title, e.g. to fit an inline badge.',
  },
  {
    name: 'children',
    type: 'ReactNode',
    description: 'Rendered between the header and the footer, e.g. an inline ErrorState.',
  },
  {
    name: 'icon',
    type: 'IconComponent',
    default: 'Trash2',
    description: 'Icon shown in the tinted circle next to the title.',
  },
];

export const apiReference: ApiTable[] = [{ title: 'ConfirmDialog', props: confirmDialogProps }];
