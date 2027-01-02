'use client';

import {
  MarketingContainer,
  MarketingEyebrow,
  MarketingHeading,
  MarketingLead,
  MarketingNote,
  MarketingSection,
} from '#registry/blocks/marketing-section';

export default function Demo() {
  return (
    <MarketingSection className="w-full" rule="both" space="strip">
      <MarketingContainer>
        <MarketingEyebrow marker>Modules</MarketingEyebrow>
        <MarketingHeading size="default">Built to share records</MarketingHeading>
        <MarketingLead>Each module reads what the others write.</MarketingLead>
        <MarketingNote>Available on every plan.</MarketingNote>
      </MarketingContainer>
    </MarketingSection>
  );
}
