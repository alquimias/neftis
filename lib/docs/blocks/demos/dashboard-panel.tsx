'use client';

import { DashboardPanel, ShareList } from '#registry/blocks/dashboard-panel';

export default function Demo() {
  return (
    <DashboardPanel title="Incidents by area" description="Last 30 days" className="w-full max-w-md">
      <ShareList
        items={[
          { id: 'ops', label: 'Operations', value: '24', share: 0.6 },
          { id: 'log', label: 'Logistics', value: '12', share: 0.3 },
          { id: 'adm', label: 'Administration', value: '4', share: 0.1 },
        ]}
      />
    </DashboardPanel>
  );
}
