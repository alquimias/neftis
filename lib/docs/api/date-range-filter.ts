import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const dateRangeFilterProps: PropDef[] = [
  { name: 'from', type: 'string', description: 'ISO date string for the start of the range.' },
  { name: 'to', type: 'string', description: 'ISO date string for the end of the range.' },
  { name: 'onFromChange', type: '(value: string) => void', description: 'Called with the new from value.' },
  { name: 'onToChange', type: '(value: string) => void', description: 'Called with the new to value.' },
  { name: 'onClear', type: '() => void', description: 'Called by the Clear button, shown once either end is set.' },
  { name: 'fromLabel', type: 'string', default: '"From"', description: "The from field's label." },
  { name: 'toLabel', type: 'string', default: '"To"', description: "The to field's label." },
];

export const apiReference: ApiTable[] = [{ title: 'DateRangeFilter', props: dateRangeFilterProps }];
