import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const successCheckProps: PropDef[] = [
  {
    name: 'show',
    type: 'boolean',
    default: 'true',
    description: 'Mounts the mark with its entrance and unmounts it with its exit. Flip it to replay.',
  },
  {
    name: 'size',
    type: 'number',
    default: '40',
    description: 'Diameter in px. The check and its stroke scale with it.',
  },
  {
    name: 'appear',
    type: 'boolean',
    default: 'false',
    description: 'Plays the entrance when the mark mounts already shown, for the screen that replaces a form the moment it is sent. Off, it mounts still.',
  },
  {
    name: 'label',
    type: 'string',
    default: '"Done"',
    description: 'What a screen reader hears when the mark appears.',
  },
];

export const apiReference: ApiTable[] = [{ title: 'SuccessCheck', props: successCheckProps }];
