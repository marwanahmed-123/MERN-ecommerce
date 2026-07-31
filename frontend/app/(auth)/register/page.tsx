'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Card from '@/components/ui/Card';
import RegisterForm from '@/components/forms/RegisterForm';
import { useAuth } from '@/lib/context/AuthContext';

export default function RegisterPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && isAuthenticated) router.push('/');
  }, [isAuthenticated, isLoading, router]);

  if (isLoading || isAuthenticated) return null;

  return (
    <Card className="w-full max-w-lg p-8 cyber-glow">
      <div className="mb-8 text-center">
        <h1 className="font-mono text-2xl font-bold tracking-widest text-cyber-cyan">
          CREATE ACCOUNT
        </h1>
        <div className="mt-2 h-px bg-gradient-to-r from-transparent via-cyber-cyan to-transparent" />
      </div>

      <RegisterForm />

      <p className="mt-6 text-center font-mono text-xs text-zinc-500">
        ALREADY HAVE AN ACCOUNT?{' '}
        <Link
          href="/login"
          className="text-cyber-cyan transition-colors hover:text-cyber-magenta"
        >
          SIGN IN
        </Link>
      </p>
    </Card>
  );
}
