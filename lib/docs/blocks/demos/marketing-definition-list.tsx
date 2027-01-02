'use client';

import { MarketingDefinitionList } from '#registry/blocks/marketing-definition-list';

export default function Demo() {
  return (
    <MarketingDefinitionList
      className="w-full"
      items={[
        { term: 'Traceable', definition: 'Every change keeps its author.' },
        { term: 'Current', definition: 'Figures update as records arrive.' },
        { term: 'Yours', definition: 'Export everything whenever you want.' },
      ]}
    />
  );
}
