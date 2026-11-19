// The API reference of /docs/progress: its PropsTables and the API section
// of /docs/progress.md both read these, so the two cannot drift.
import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const progressProps: PropDef[] = [
  {
    name: 'value',
    type: 'number | null',
    description: 'The current value, 0-max. null renders an indeterminate sweep.',
  },
  { name: 'max', type: 'number', default: '100', description: 'The maximum value.' },
  {
    name: 'label',
    type: 'string',
    description: "Accessible name; the track has no visible label of its own.",
  },
  {
    name: 'size',
    type: '"default" | "compact"',
    description:
      'Pins the track height to one step of the size ladder. Omitted, it follows the surrounding SizeProvider.',
  },
];

/** The page's tables in page order, titled as on the page. */
export const apiReference: ApiTable[] = [{ title: 'Progress', props: progressProps }];
