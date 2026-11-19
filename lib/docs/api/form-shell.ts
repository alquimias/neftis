import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const formShellProps: PropDef[] = [
  {
    name: 'card',
    type: 'boolean',
    default: 'true',
    description: 'Applies the card border, padding and shape radius to the form. Pass false to lay out the fields yourself.',
  },
  {
    name: 'containerClassName',
    type: 'string',
    description: 'Class on the outer wrapper, outside the <form>.',
  },
];

export const formSectionProps: PropDef[] = [
  { name: 'title', type: 'ReactNode', description: "The section's heading." },
  { name: 'description', type: 'ReactNode', description: 'Extra text under the title, in the same column.' },
  {
    name: 'actions',
    type: 'ReactNode',
    description: 'Right-aligned actions next to the title. Switches the header to a row layout.',
  },
];

export const apiReference: ApiTable[] = [
  { title: 'FormShell', props: formShellProps },
  { title: 'FormSection', props: formSectionProps },
];
