'use client';

import { Separator } from '#registry/radix/separator';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { separatorProps } from '#lib/docs/api/separator';

const basicCode = `import { Separator } from "./components";

<div>
  <p>Profile</p>
  <Separator className="my-3" />
  <p>Settings</p>
</div>`;

const verticalCode = `<div className="flex h-5 items-center gap-3">
  <span>Blog</span>
  <Separator orientation="vertical" />
  <span>Docs</span>
  <Separator orientation="vertical" />
  <span>Source</span>
</div>`;

export default function SeparatorDoc() {
  return (
    <DocPage
      title="Separator"
      slug="separator"
      description="A single hairline divider, horizontal or vertical, decorative or semantic."
    >
      <DocSection title="Basic">
        <ComponentPreview code={basicCode}>
          <div className="w-full max-w-sm text-site-caption">
            <p>Profile</p>
            <Separator className="my-3" />
            <p>Settings</p>
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="Vertical">
        <ComponentPreview code={verticalCode}>
          <div className="flex h-5 items-center gap-3 text-site-caption">
            <span>Blog</span>
            <Separator orientation="vertical" />
            <span>Docs</span>
            <Separator orientation="vertical" />
            <span>Source</span>
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable props={separatorProps} />
      </DocSection>
    </DocPage>
  );
}
