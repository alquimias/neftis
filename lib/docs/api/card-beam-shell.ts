import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const cardBeamShellProps: PropDef[] = [
  { name: 'children', type: 'ReactNode', description: 'The card content — the shell only draws the border and hover.' },
  { name: 'className', type: 'string', description: 'Extra classes on the Card.' },
];

export const apiReference: ApiTable[] = [{ title: 'CardBeamShell', props: cardBeamShellProps }];
