'use client';

import {
  SettingsField,
  SettingsHeader,
  SettingsPage,
  SettingsSection,
} from '#registry/blocks/settings-layout';
import { Input } from '#components/ui/input';

export default function Demo() {
  return (
    <SettingsPage className="w-full">
      <SettingsHeader title="Account" description="How you appear to your team." />
      <SettingsSection title="Profile">
        <SettingsField label="Name" htmlFor="settings-name">
          <Input id="settings-name" defaultValue="Ana Ruiz" />
        </SettingsField>
      </SettingsSection>
    </SettingsPage>
  );
}
