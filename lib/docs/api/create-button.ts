import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const createButtonProps: PropDef[] = [
  { name: 'href', type: 'string', description: 'Renders as a link (asChild + an anchor) instead of a button.' },
  { name: '...props', type: 'ButtonProps', description: 'Every other Button prop except variant, leadingIcon and asChild, which CreateButton owns.' },
];

export const apiReference: ApiTable[] = [{ title: 'CreateButton', props: createButtonProps }];
