'use client';

import {
  MarketingFrame,
  MarketingIndexRow,
  MarketingRail,
  MarketingRailSection,
  MarketingStatement,
} from '#registry/blocks/marketing-frame';

export default function Demo() {
  return (
    <MarketingFrame>
      <MarketingRail label="Sections" items={[{ id: 'frame-why', label: 'Why' }, { id: 'frame-what', label: 'What' }]}>
        <MarketingRailSection id="frame-why">
          <MarketingStatement strong="One record.">Every team reads the same figures.</MarketingStatement>
        </MarketingRailSection>
        <MarketingRailSection id="frame-what" flush>
          <MarketingIndexRow
            label="Modules"
            entries={[
              { title: 'Accounting', body: 'Double entry, checked.' },
              { title: 'Safety', body: 'Risks and follow-up.' },
            ]}
          />
        </MarketingRailSection>
      </MarketingRail>
    </MarketingFrame>
  );
}
