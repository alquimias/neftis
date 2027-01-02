'use client';

import { MarketingNumberedList } from '#registry/blocks/marketing-numbered-list';

export default function Demo() {
  return (
    <MarketingNumberedList
      className="w-full"
      tone="step"
      min={160}
      items={[
        { number: '01', title: 'Create', body: 'Open your workspace.' },
        { number: '02', title: 'Import', body: 'Bring your records.' },
        { number: '03', title: 'Invite', body: 'Add your team.' },
      ]}
    />
  );
}
