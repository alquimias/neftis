import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const entityFormDialogShellProps: PropDef[] = [
  { name: 'open', type: 'boolean', description: 'Whether the dialog is open.' },
  { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Called when the dialog should open or close.' },
  { name: 'title', type: 'string', description: 'Dialog title, next to the icon badge.' },
  { name: 'submitLabel', type: 'string', description: 'Submit button label while idle.' },
  { name: 'savingLabel', type: 'string', default: '"Saving…"', description: 'Submit button label while isSaving.' },
  { name: 'isSaving', type: 'boolean', description: 'Disables the button and swaps its label.' },
  { name: 'onSubmit', type: '(event: FormEvent<HTMLFormElement>) => void', description: "The form's submit handler." },
  { name: 'icon', type: 'IconComponent', default: 'pencil', description: 'Icon in the badge next to the title.' },
];

export const apiReference: ApiTable[] = [
  { title: 'EntityFormDialogShell', props: entityFormDialogShellProps },
];
