import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const avatarProps: PropDef[] = [
  {
    name: 'size',
    type: '"default" | "compact" | "lg" | "sm"',
    default: '"default"',
    description:
      'default is 32px, compact (and the sm alias) is 24px, lg is 40px. The fallback type follows the surrounding SizeProvider.',
  },
];

export const avatarFallbackProps: PropDef[] = [
  {
    name: 'children',
    type: 'ReactNode',
    description: 'Initials or another mark, shown until the image loads.',
  },
];

export const apiReference: ApiTable[] = [
  { title: 'Avatar', props: avatarProps },
  { title: 'AvatarFallback', props: avatarFallbackProps },
];
