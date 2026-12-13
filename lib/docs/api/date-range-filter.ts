import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const dateRangeFilterProps: PropDef[] = [
  { name: 'from', type: 'string', description: 'Start of the range as `yyyy-mm-dd`, `""` for none.' },
  {
    name: 'to',
    type: 'string',
    description: 'End of the range as `yyyy-mm-dd`, `""` for none. Both ends are inclusive.',
  },
  {
    name: 'onChange',
    type: '(range: { from: string; to: string }) => void',
    description:
      'Runs with both ends: on a picked range, on a preset, and with 2 empty strings when the range is cleared.',
  },
  { name: 'label', type: 'string', default: '"Period"', description: "The field's label." },
  { name: 'clearLabel', type: 'string', default: '"Clear range"', description: "The Clear button's label." },
  {
    name: 'placeholder',
    type: 'string',
    default: '"Pick dates"',
    description: 'Shown while no range is set.',
  },
  {
    name: 'typeable',
    type: 'boolean',
    default: 'true',
    description: 'The range can be typed as well as picked: "Nov 4 → Nov 11".',
  },
  {
    name: 'presets',
    type: 'DatePickerPreset[]',
    description: 'Ranges listed beside the calendar, such as "Last 7 days".',
  },
  { name: 'locale', type: 'string', description: "BCP 47 locale for the dates. Defaults to the browser's." },
  { name: 'className', type: 'string', description: 'Classes on the filter row.' },
];

export const apiReference: ApiTable[] = [{ title: 'DateRangeFilter', props: dateRangeFilterProps }];
