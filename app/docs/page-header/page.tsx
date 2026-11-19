'use client';

import { PageHeader } from '#registry/default/page-header';
import { Button } from '#components/ui/button';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { pageHeaderProps } from '#lib/docs/api/page-header';

const basicCode = `import { PageHeader } from "./components";
import { Button } from "./components";

<PageHeader
  title="Projects"
  description="Everything your team is building."
  actions={<Button>New project</Button>}
/>`;

export default function PageHeaderDoc() {
  return (
    <DocPage
      title="PageHeader"
      slug="page-header"
      description="Page-level title block with a trailing row of height-matched actions."
    >
      <DocSection title="Basic">
        <ComponentPreview code={basicCode}>
          <PageHeader
            title="Projects"
            description="Everything your team is building."
            actions={<Button>New project</Button>}
          />
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable props={pageHeaderProps} />
      </DocSection>
    </DocPage>
  );
}
