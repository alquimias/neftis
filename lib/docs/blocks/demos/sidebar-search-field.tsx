'use client';

import { SidebarSearchField } from '#registry/blocks/sidebar-app/search-field';
import { SidebarProvider } from '#components/flavored/sidebar';

export default function Demo() {
  return (
    <SidebarProvider className="min-h-0 w-64">
      <div className="w-full">
        <SidebarSearchField />
      </div>
    </SidebarProvider>
  );
}
