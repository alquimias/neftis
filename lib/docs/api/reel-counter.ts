import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const reelCounterProps: PropDef[] = [
  { name: 'text', type: 'string', description: 'The string to spin in. Non-digit characters render plain.' },
  {
    name: 'animate',
    type: 'boolean',
    default: 'true',
    description: 'Off (or prefers-reduced-motion) renders the final text with no spin.',
  },
  { name: 'spins', type: 'number', default: '2', description: 'Full 0-9 turns before landing on the real digit.' },
];

export const apiReference: ApiTable[] = [{ title: 'ReelCounter', props: reelCounterProps }];
