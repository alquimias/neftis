'use client';

import { LoginPage } from '#components/auth/login-page';
import { RegisterPage } from '#components/auth/register-page';
import { AppSidebar } from '#components/sidebar-app/app-sidebar';
import { SidebarInsetTopbar } from '#components/sidebar-app/inset-topbar';
import { SidebarInset, SidebarProvider } from '#components/flavored/sidebar';

// The Pages section's tiles: each screen fills its stage. Below md the rows
// size to their content, so the screen brings its own height.
const SCREEN = 'relative flex w-full overflow-hidden bg-background h-[560px] md:h-full';

export function AppShellPreview() {
  return (
    <div className={SCREEN}>
      <SidebarProvider className="h-full min-h-0" persist={false} mobileBreakpoint={0} peek="hover">
        <AppSidebar className="h-full" />
        <SidebarInset className="min-h-0">
          <SidebarInsetTopbar />
          <main className="flex flex-1 flex-col gap-4 p-4" />
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

export function LoginPreview() {
  return (
    <div className={SCREEN}>
      <LoginPage className="h-full min-h-0" registerHref="/docs/register" />
    </div>
  );
}

export function RegisterPreview() {
  return (
    <div className={SCREEN}>
      <RegisterPage className="h-full min-h-0" loginHref="/docs/login" />
    </div>
  );
}
