'use client';

import { ProfileCard } from '#registry/blocks/profile-card';
import { Button } from '#components/ui/button';

export default function Demo() {
  return (
    <ProfileCard
      className="w-full max-w-xs"
      avatar={<span className="flex size-full items-center justify-center">AR</span>}
      name="Ana Ruiz"
      subtitle="Operations director"
      stats={[
        { label: 'Teams', value: 3 },
        { label: 'Reports', value: 12 },
      ]}
      actions={<Button>Message</Button>}
    />
  );
}
