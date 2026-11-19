import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const chartContainerProps: PropDef[] = [
  { name: 'config', type: 'ChartConfig', description: 'Maps a data key to a label/icon and a color or light/dark pair.' },
  { name: 'children', type: 'RechartsPrimitive children', description: 'The Recharts chart (LineChart, BarChart, ...).' },
  { name: 'id', type: 'string', description: 'Overrides the generated data-chart id.' },
];

export const chartTooltipContentProps: PropDef[] = [
  { name: 'indicator', type: '"line" | "dot" | "dashed"', default: '"dot"', description: 'Shape of the per-series swatch.' },
  { name: 'hideLabel', type: 'boolean', default: 'false', description: 'Hides the tooltip\'s label row.' },
  { name: 'hideIndicator', type: 'boolean', default: 'false', description: 'Hides the swatch.' },
  { name: 'nameKey', type: 'string', description: 'Overrides the key used to look up each series\' config entry.' },
  { name: 'labelKey', type: 'string', description: 'Overrides the key used to look up the label\'s config entry.' },
];

export const apiReference: ApiTable[] = [
  { title: 'ChartContainer', props: chartContainerProps },
  { title: 'ChartTooltipContent', props: chartTooltipContentProps },
];
