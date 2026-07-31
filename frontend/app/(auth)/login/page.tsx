'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Card from '@/components/ui/Card';
import LoginForm from '@/components/forms/LoginForm';
import { useAuth } from '@/lib/context/AuthContext';

export default function LoginPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && isAuthenticated) router.push('/');
  }, [isAuthenticated, isLoading, router]);

  if (isLoading || isAuthenticated) return null;

  return (
    <Card className="w-full max-w-md p-8 cyber-glow">
      <div className="mb-8 text-center">
        <h1 className="font-mono text-2xl font-bold tracking-widest text-cyber-cyan">
          WELCOME BACK
        </h1>
        <div className="mt-2 h-px bg-gradient-to-r from-transparent via-cyber-cyan to-transparent" />
      </div>

      <LoginForm />

      <p className="mt-6 text-center font-mono text-xs text-zinc-500">
        NO ACCOUNT?{' '}
        <Link
          href="/register"
          className="text-cyber-cyan transition-colors hover:text-cyber-magenta"
        >
          SIGN UP
        </Link>
      </p>
    </Card>
  );
}
