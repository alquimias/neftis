import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const pageHeaderProps: PropDef[] = [
  { name: 'title', type: 'string', description: 'The page title.' },
  { name: 'description', type: 'string', description: 'Optional supporting line.' },
  {
    name: 'actions',
    type: 'ReactNode',
    description:
      'Wrapped in PageHeaderActions — every child (a Fragment is flattened first) gets the same 36px-tall slot.',
  },
];

export const apiReference: ApiTable[] = [{ title: 'PageHeader', props: pageHeaderProps }];
