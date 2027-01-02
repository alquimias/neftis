'use client';

import {
  MarketingMockBar,
  MarketingMockFrame,
  MarketingMockRow,
} from '#registry/blocks/marketing-mock-frame';

export default function Demo() {
  return (
    <MarketingMockFrame label="A list of open tasks" className="w-full max-w-md">
      <MarketingMockBar>Open tasks</MarketingMockBar>
      <MarketingMockRow rule>Forklift inspection</MarketingMockRow>
      <MarketingMockRow rule tone="selected">Fire drill</MarketingMockRow>
      <MarketingMockRow tone="red">Ergonomics review</MarketingMockRow>
    </MarketingMockFrame>
  );
}
