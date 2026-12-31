'use client';

import { OrgTree, OrgTreeNode } from '#registry/blocks/org-tree';

export default function Demo() {
  return (
    <OrgTree aria-label="Organization" className="w-full max-w-md">
      <OrgTreeNode title="Management" description="Ana Ruiz" defaultOpen>
        <OrgTreeNode title="Operations" description="Luis Mora" note="12 people" />
        <OrgTreeNode title="Finance" description="Sara Gil" />
      </OrgTreeNode>
    </OrgTree>
  );
}
