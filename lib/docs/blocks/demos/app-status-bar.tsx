'use client';

import { AppStatusBar } from '#registry/blocks/app-status-bar';

export default function Demo() {
  return (
    <AppStatusBar
      className="w-full"
      routeLabel="Dashboard"
      userLabel="Jane Doe"
      tenantName="Acme"
      environmentLabel="staging"
      health={{ status: 'ok' }}
      version="2.4.0"
    />
  );
}
