'use client';

import { useState } from 'react';
import { MarketingThemeToggle } from '#registry/blocks/marketing-theme-toggle';
import { MarketingTopbar } from '#registry/blocks/marketing-topbar';

export default function Demo() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  return (
    <MarketingTopbar
      className="w-full"
      brand="Acme"
      items={[
        { label: 'Modules', href: '#modules' },
        { label: 'Pricing', href: '#pricing' },
      ]}
      signIn={{ label: 'Sign in', href: '#' }}
      signUp={{ label: 'Create account', href: '#' }}
      themeToggle={<MarketingThemeToggle theme={theme} onThemeChange={setTheme} />}
    />
  );
}
