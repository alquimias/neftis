'use client';

import { MarketingQuote } from '#registry/blocks/marketing-quote';

export default function Demo() {
  return (
    <MarketingQuote attribution="Sample attribution" pending pendingLabel="Sample">
      We stopped reconciling spreadsheets at the end of every month.
    </MarketingQuote>
  );
}
