'use client';

import { SetupChecklist } from '#registry/blocks/setup-checklist';

export default function Demo() {
  return (
    <SetupChecklist
      className="w-full max-w-md"
      title="Set up your account"
      description="Three steps to get going."
      steps={[
        { id: 'company', title: 'Add your company', done: true },
        { id: 'team', title: 'Invite your team', done: false, onSelect: () => {} },
        { id: 'records', title: 'Import records', done: false, onSelect: () => {} },
      ]}
    />
  );
}
