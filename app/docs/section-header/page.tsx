'use client';

import { SectionHeader } from '#registry/default/section-header';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { sectionHeaderProps } from '#lib/docs/api/section-header';

const plainCode = `import { SectionHeader } from "./components";

<SectionHeader title="Billing" description="Plan, invoices and payment method." />`;

const accentCode = `import { SectionHeader } from "./components";

<SectionHeader
  variant="accent"
  title="Production"
  description="12 services, all healthy."
  dotColor="#22c55e"
/>`;

export default function SectionHeaderDoc() {
  return (
    <DocPage
      title="SectionHeader"
      slug="section-header"
      description="Section-level title row, plain or with a colored accent dot and a mount reveal."
    >
      <DocSection title="Plain">
        <ComponentPreview code={plainCode}>
          <SectionHeader title="Billing" description="Plan, invoices and payment method." />
        </ComponentPreview>
      </DocSection>

      <DocSection title="Accent">
        <ComponentPreview code={accentCode}>
          <SectionHeader
            variant="accent"
            title="Production"
            description="12 services, all healthy."
            dotColor="#22c55e"
          />
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable props={sectionHeaderProps} />
      </DocSection>
    </DocPage>
  );
}
