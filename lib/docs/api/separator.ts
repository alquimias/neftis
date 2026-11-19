// The API reference of /docs/separator: its PropsTables and the API section
// of /docs/separator.md both read these, so the two cannot drift.
import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const separatorProps: PropDef[] = [
  {
    name: 'orientation',
    type: '"horizontal" | "vertical"',
    default: '"horizontal"',
    description: 'The axis the hairline runs across.',
  },
  {
    name: 'decorative',
    type: 'boolean',
    default: 'false',
    description:
      'Purely visual (no semantic break between the content around it) when true, so it drops out of the accessibility tree.',
  },
];

/** The page's tables in page order, titled as on the page. */
export const apiReference: ApiTable[] = [{ title: 'Separator', props: separatorProps }];
