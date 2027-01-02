'use client';

import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { BlockDemo } from '#lib/docs/blocks/block-demo';
import { CodeBlock } from '#registry/default/code-block';

interface BlockDocProps {
  slug: string;
  title: string;
  description: string;
  code: string;
  /** The exported types of the block's source, verbatim. */
  types: string;
}

export function BlockDoc({ slug, title, description, code, types }: BlockDocProps) {
  return (
    <DocPage title={title} slug={slug} description={description}>
      <DocSection title="Preview">
        <ComponentPreview code={code} inspectRulers={false}>
          <BlockDemo slug={slug} />
        </ComponentPreview>
      </DocSection>

      {types && (
        <DocSection title="Types">
          <CodeBlock code={types} language="tsx" />
        </DocSection>
      )}
    </DocPage>
  );
}
