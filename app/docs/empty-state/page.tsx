'use client';

import { EmptyState } from '#registry/default/empty-state';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { emptyStateProps } from '#lib/docs/api/empty-state';

const tableCode = `import { EmptyState } from "./components";

<EmptyState
  title="No projects yet"
  description="Create your first project to get started."
  action={{ label: "New project", onClick: () => {}, create: true }}
/>`;

const searchCode = `import { EmptyState } from "./components";

<EmptyState
  variant="search"
  title="No results"
  description="Try a different search term."
/>`;

export default function EmptyStateDoc() {
  return (
    <DocPage
      title="EmptyState"
      slug="empty-state"
      description="Filler for a list, table or panel with nothing in it, with a create, navigate, or plain action."
    >
      <DocSection title="Basic">
        <ComponentPreview code={tableCode}>
          <EmptyState
            title="No projects yet"
            description="Create your first project to get started."
            action={{ label: 'New project', onClick: () => {}, create: true }}
          />
        </ComponentPreview>
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={searchCode}>
          <EmptyState variant="search" title="No results" description="Try a different search term." />
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable props={emptyStateProps} />
      </DocSection>
    </DocPage>
  );
}
