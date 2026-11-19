'use client';

import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '#registry/default/chart';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { apiReference } from '#lib/docs/api/chart';

const data = [
  { month: 'Jan', revenue: 186 },
  { month: 'Feb', revenue: 305 },
  { month: 'Mar', revenue: 237 },
  { month: 'Apr', revenue: 273 },
  { month: 'May', revenue: 309 },
  { month: 'Jun', revenue: 214 },
];

const config = {
  revenue: { label: 'Revenue', color: 'var(--fluid-accent, #6B97FF)' },
} satisfies ChartConfig;

const basicCode = `import { ChartContainer, ChartTooltip, ChartTooltipContent } from "./components";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

const config = { revenue: { label: "Revenue", color: "var(--fluid-accent)" } };

<ChartContainer config={config}>
  <BarChart data={data}>
    <CartesianGrid vertical={false} />
    <XAxis dataKey="month" tickLine={false} axisLine={false} />
    <ChartTooltip content={<ChartTooltipContent />} />
    <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
  </BarChart>
</ChartContainer>`;

export default function ChartDoc() {
  return (
    <DocPage
      title="Chart"
      slug="chart"
      description="Theme-aware color layer over Recharts: a config maps each data key to a label/icon and a color."
    >
      <DocSection title="Basic">
        <ComponentPreview code={basicCode}>
          <ChartContainer config={config} className="h-64 w-full">
            <BarChart data={data}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
            </BarChart>
          </ChartContainer>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable groups={apiReference} />
      </DocSection>
    </DocPage>
  );
}
