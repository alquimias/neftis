'use client';

import { SelectField, SelectItem } from '#registry/blocks/select-field';

export default function Demo() {
  return (
    <SelectField label="Area" placeholder="Choose an area" fieldClassName="w-full max-w-xs">
      <SelectItem index={0} value="ops">Operations</SelectItem>
      <SelectItem index={1} value="fin">Finance</SelectItem>
    </SelectField>
  );
}
