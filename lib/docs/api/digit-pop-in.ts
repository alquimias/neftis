import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const digitPopInProps: PropDef[] = [
  { name: 'text', type: 'string', description: 'The string to pop in, character by character.' },
  {
    name: 'animate',
    type: 'boolean',
    default: 'true',
    description: 'Off renders the text plainly — for a value that already animated in.',
  },
];

export const apiReference: ApiTable[] = [{ title: 'DigitPopIn', props: digitPopInProps }];
