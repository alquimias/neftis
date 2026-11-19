'use client';

import { AuthLoadingState, PageTransitionLoader } from '#registry/default/page-transition-loader';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { apiReference } from '#lib/docs/api/page-transition-loader';

const basicCode = `import { PageTransitionLoader } from "./components";

<PageTransitionLoader className="py-12" />`;

const authCode = `import { AuthLoadingState } from "./components";

<AuthLoadingState title="Signing you in" description="This usually takes a second." />`;

export default function PageTransitionLoaderDoc() {
  return (
    <DocPage
      title="PageTransitionLoader"
      slug="page-transition-loader"
      description="Centered loading state for a route transition, plus a full-page AuthLoadingState."
    >
      <DocSection title="Basic">
        <ComponentPreview code={basicCode}>
          <PageTransitionLoader className="py-12" />
        </ComponentPreview>
      </DocSection>

      <DocSection title="Auth loading state">
        <ComponentPreview code={authCode}>
          <AuthLoadingState title="Signing you in" description="This usually takes a second." />
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable groups={apiReference} />
      </DocSection>
    </DocPage>
  );
}
