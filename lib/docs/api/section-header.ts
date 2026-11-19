import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const sectionHeaderProps: PropDef[] = [
  { name: 'title', type: 'string', description: 'The section title.' },
  { name: 'description', type: 'string', description: 'Optional supporting line.' },
  { name: 'actions', type: 'ReactNode', description: 'Trailing action row.' },
  {
    name: 'variant',
    type: '"plain" | "accent"',
    default: '"plain"',
    description: 'accent adds a colored dot and a mount-triggered reveal-product-subtle.',
  },
  { name: 'dotColor', type: 'string', default: '"var(--fluid-accent, #6B97FF)"', description: 'Dot color for accent.' },
  { name: 'animateReveal', type: 'boolean', default: 'true', description: 'Off skips the reveal for accent.' },
];

export const apiReference: ApiTable[] = [{ title: 'SectionHeader', props: sectionHeaderProps }];
