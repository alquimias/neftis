'use client';

import { Users } from 'lucide-react';
import { StatCard } from '#registry/default/stat-card';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { statCardProps } from '#lib/docs/api/stat-card';

const basicCode = `import { StatCard } from "./components";
import { Users } from "lucide-react";

<StatCard
  icon={<Users className="size-4" />}
  label="Active users"
  value={1284}
  description="Last 30 days"
  trend="+12% vs previous period"
/>`;

export default function StatCardDoc() {
  return (
    <DocPage
      title="StatCard"
      slug="stat-card"
      description="KPI tile: a label, a ReelCounter-animated value, an optional icon, trend and description."
    >
      <DocSection title="Basic">
        <ComponentPreview code={basicCode}>
          <div className="max-w-xs">
            <StatCard
              icon={<Users className="size-4" />}
              label="Active users"
              value={1284}
              description="Last 30 days"
              trend="+12% vs previous period"
            />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable props={statCardProps} />
      </DocSection>
    </DocPage>
  );
}
