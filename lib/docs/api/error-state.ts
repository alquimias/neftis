import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const errorStateProps: PropDef[] = [
  { name: 'message', type: 'string', description: 'The error text.' },
  { name: 'className', type: 'string', description: 'Extra classes on the Banner.' },
];

export const apiReference: ApiTable[] = [{ title: 'ErrorState', props: errorStateProps }];
