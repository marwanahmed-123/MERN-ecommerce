'use client';

import { useState, type FormEvent } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import type { ApiError } from '@/types/auth';

export default function LoginForm() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setIsLoading(true);

    try {
      await login({ email, password });
    } catch (err: unknown) {
      const apiErr = err as ApiError;
      if (apiErr.errors) {
        const fields: Record<string, string> = {};
        for (const e of apiErr.errors) {
          fields[e.field] = e.message;
        }
        setFieldErrors(fields);
      } else {
        setError(apiErr.message || 'Login failed');
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {error && (
        <div className="border border-cyber-magenta/30 bg-cyber-magenta/10 px-4 py-3">
          <p className="font-mono text-xs text-cyber-magenta">{error}</p>
        </div>
      )}

      <Input
        label="Email"
        type="email"
        placeholder="neo@matrix.io"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={fieldErrors.email}
        required
      />

      <Input
        label="Password"
        type="password"
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={fieldErrors.password}
        required
      />

      <Button type="submit" isLoading={isLoading}>
        ACCESS TERMINAL
      </Button>
    </form>
  );
}
