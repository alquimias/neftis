'use client';

import { DetailList, DetailRow, SettingList, SettingRow } from '#registry/blocks/detail-rows';
import { Switch } from '#components/ui/switch';
import { useState } from 'react';

export default function Demo() {
  const [on, setOn] = useState(true);
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <DetailList>
        <DetailRow label="Plan">Business</DetailRow>
        <DetailRow label="Members">24</DetailRow>
      </DetailList>
      <SettingList>
        <SettingRow label="Weekly summary" description="Sent on Mondays.">
          <Switch label="On" checked={on} onToggle={() => setOn(!on)} />
        </SettingRow>
      </SettingList>
    </div>
  );
}
