'use client';

import { CardBeamShell } from '#registry/default/card-beam-shell';
import { CardContent, CardHeader, CardTitle } from '#components/ui/card';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { cardBeamShellProps } from '#lib/docs/api/card-beam-shell';

const basicCode = `import { CardBeamShell } from "./components";
import { CardHeader, CardTitle, CardContent } from "./components";

<CardBeamShell>
  <CardHeader>
    <CardTitle>Revenue</CardTitle>
  </CardHeader>
  <CardContent>$48,200</CardContent>
</CardBeamShell>`;

export default function CardBeamShellDoc() {
  return (
    <DocPage
      title="CardBeamShell"
      slug="card-beam-shell"
      description="Bordered, hover-lit card shell shared by a dashboard's KPI and alert cards."
    >
      <DocSection title="Basic">
        <ComponentPreview code={basicCode}>
          <div className="max-w-xs">
            <CardBeamShell>
              <CardHeader>
                <CardTitle>Revenue</CardTitle>
              </CardHeader>
              <CardContent>$48,200</CardContent>
            </CardBeamShell>
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable props={cardBeamShellProps} />
      </DocSection>
    </DocPage>
  );
}
