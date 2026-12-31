'use client';

import { SidebarWorkspaceHeader, WorkspaceTile } from '#registry/blocks/sidebar-workspace-header';
import { SidebarProvider } from '#components/flavored/sidebar';

export default function Demo() {
  return (
    <SidebarProvider className="min-h-0 w-64">
      <div className="w-full">
        <SidebarWorkspaceHeader name="Acme" tile={<WorkspaceTile>A</WorkspaceTile>} />
      </div>
    </SidebarProvider>
  );
}
