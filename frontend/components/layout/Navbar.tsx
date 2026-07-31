'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/context/AuthContext';
import Button from '@/components/ui/Button';

export default function Navbar() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-cyber-border bg-cyber-dark/90 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          className="cyber-glitch font-mono text-xl font-bold tracking-widest text-cyber-cyan"
        >
          RIG_FORGE
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="font-mono text-xs tracking-widest text-zinc-400 transition-colors hover:text-cyber-cyan"
          >
            HOME
          </Link>

          {isLoading ? (
            <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-cyber-cyan border-t-transparent" />
          ) : isAuthenticated ? (
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs text-cyber-cyan">
                {user?.firstName} {user?.lastName}
              </span>
              <Button variant="ghost" onClick={logout}>
                LOGOUT
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button variant="ghost">LOGIN</Button>
              </Link>
              <Link href="/register">
                <Button>REGISTER</Button>
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
