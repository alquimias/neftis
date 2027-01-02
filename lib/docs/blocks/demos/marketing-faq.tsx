'use client';

import { MarketingFaq } from '#registry/blocks/marketing-faq';

export default function Demo() {
  return (
    <MarketingFaq
      className="w-full"
      items={[
        { question: 'Can I import my data?', answer: 'Yes, from a spreadsheet.', defaultOpen: true },
        { question: 'Is there a trial?', answer: '14 days with every module.' },
      ]}
    />
  );
}
