'use client';

import { PopulationPyramid } from '#registry/blocks/population-pyramid';

export default function Demo() {
  return (
    <PopulationPyramid
      className="w-full"
      aria-label="Workers by age and group"
      leftLabel="Group A"
      rightLabel="Group B"
      withheldLabel="Withheld"
      rows={[
        { label: '18–29', left: { value: 14 }, right: { value: 11 } },
        { label: '30–44', left: { value: 22 }, right: { value: 25 } },
        { label: '45+', left: { value: null }, right: { value: 9 } },
      ]}
    />
  );
}
