import type { ReactNode } from 'react';

export const metadata = {
  title: 'Auth - Rig Forge',
};

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 pt-16">
      <div className="fixed inset-0 cyber-grid-bg opacity-30 pointer-events-none" />
      {children}
    </div>
  );
}
