import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const statCardProps: PropDef[] = [
  { name: 'label', type: 'string', description: 'The metric name, clamped to 2 lines.' },
  { name: 'value', type: 'string | number', description: 'The metric value.' },
  {
    name: 'animateValue',
    type: 'boolean',
    default: 'true',
    description: 'Off skips the ReelCounter spin, for a non-numeric value or one that already animated in.',
  },
  { name: 'icon', type: 'ReactNode', description: 'Shown top-right in a tinted square.' },
  { name: 'trend', type: 'ReactNode', description: 'Rendered under the value, e.g. a delta.' },
  { name: 'description', type: 'string', description: 'A supporting line under the value.' },
];

export const apiReference: ApiTable[] = [{ title: 'StatCard', props: statCardProps }];
