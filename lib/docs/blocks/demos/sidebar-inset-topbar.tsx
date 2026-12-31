'use client';

import { SidebarInsetTopbar } from '#registry/blocks/sidebar-app/inset-topbar';
import { SidebarProvider } from '#components/flavored/sidebar';

export default function Demo() {
  return (
    <SidebarProvider className="min-h-0 w-full">
      <SidebarInsetTopbar className="w-full">People</SidebarInsetTopbar>
    </SidebarProvider>
  );
}
