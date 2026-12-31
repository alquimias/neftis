'use client';

import { SidebarUserFooter } from '#registry/blocks/sidebar-user-footer';
import { SidebarProvider } from '#components/flavored/sidebar';
import { MenuItem } from '#components/ui/menu-item';

export default function Demo() {
  return (
    <SidebarProvider className="min-h-0 w-64">
      <div className="w-full">
        <SidebarUserFooter
          name="Ana Ruiz"
          avatar={<span className="text-xs">AR</span>}
          menu={
            <>
              <MenuItem index={0} label="Account" />
              <MenuItem index={1} label="Sign out" />
            </>
          }
        />
      </div>
    </SidebarProvider>
  );
}
