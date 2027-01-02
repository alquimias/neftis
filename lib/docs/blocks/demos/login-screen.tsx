'use client';

import { LoginScreen } from '#registry/blocks/login-screen/login-screen';

export default function Demo() {
  return (
    <div className="h-[640px] w-full overflow-auto">
      <LoginScreen
        brand={{ eyebrow: 'Workspace', title: 'Acme', description: 'Sign in to continue.' }}
        updates={[{ version: '2.4', date: 'Nov 12', title: 'Faster search', summary: 'Results stream as you type.' }]}
        showPassword
        onSubmit={() => new Promise((resolve) => setTimeout(resolve, 1200))}
      />
    </div>
  );
}
