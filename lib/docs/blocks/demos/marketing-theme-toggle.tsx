'use client';

import { useState } from 'react';
import { MarketingThemeToggle } from '#registry/blocks/marketing-theme-toggle';

export default function Demo() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  return <MarketingThemeToggle theme={theme} onThemeChange={setTheme} />;
}
