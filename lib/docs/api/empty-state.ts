import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const emptyStateProps: PropDef[] = [
  { name: 'title', type: 'string', description: 'The heading.' },
  { name: 'description', type: 'string', description: 'Optional supporting line under the title.' },
  {
    name: 'variant',
    type: '"table" | "search" | "filter" | "permission" | "document" | "calendar"',
    default: '"table"',
    description: 'Picks the line icon for a common context.',
  },
  {
    name: 'icon',
    type: 'LucideIcon',
    description: 'Takes over from `variant` for an icon outside the preset set.',
  },
  {
    name: 'action',
    type: '{ label, to, onClick?, create? } | { label, onClick, create? } | null',
    description:
      'Create (CreateButton), navigate (to), or a plain handler (onClick) — never more than one at a time.',
  },
];

export const apiReference: ApiTable[] = [{ title: 'EmptyState', props: emptyStateProps }];
