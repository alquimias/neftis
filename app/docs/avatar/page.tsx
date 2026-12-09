'use client';

import { Avatar, AvatarFallback, AvatarImage } from '#registry/radix/avatar';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { apiReference } from '#lib/docs/api/avatar';

const basicCode = `import { Avatar, AvatarFallback, AvatarImage } from "./components";

<Avatar>
  <AvatarImage src="/portrait.jpg" alt="" />
  <AvatarFallback>AR</AvatarFallback>
</Avatar>`;

const sizesCode = `import { Avatar, AvatarFallback } from "./components";

<Avatar size="compact"><AvatarFallback>AR</AvatarFallback></Avatar>
<Avatar><AvatarFallback>AR</AvatarFallback></Avatar>
<Avatar size="lg"><AvatarFallback>AR</AvatarFallback></Avatar>`;

export default function AvatarDoc() {
  return (
    <DocPage
      title="Avatar"
      slug="avatar"
      description="A photo or initials for a person. The radius follows the shape context, and the initials stay on the caption type step."
    >
      <DocSection title="Image and fallback">
        <ComponentPreview code={basicCode}>
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src="/metadata/apple-touch-icon.png" alt="" />
              <AvatarFallback>AR</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>ML</AvatarFallback>
            </Avatar>
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="Sizes">
        <ComponentPreview code={sizesCode}>
          <div className="flex items-center gap-3">
            <Avatar size="compact">
              <AvatarFallback>AR</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>AR</AvatarFallback>
            </Avatar>
            <Avatar size="lg">
              <AvatarFallback>AR</AvatarFallback>
            </Avatar>
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable groups={apiReference} title="Avatar" />
      </DocSection>
    </DocPage>
  );
}
