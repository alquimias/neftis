'use client';

import { useState } from 'react';
import { SettingsDialog } from '#registry/blocks/dialog-sidebar/settings-dialog';
import { Button } from '#components/ui/button';

export default function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open settings</Button>
      <SettingsDialog open={open} onOpenChange={setOpen} />
    </>
  );
}
