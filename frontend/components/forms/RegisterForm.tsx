'use client';

import { useState, type FormEvent } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import type { ApiError } from '@/types/auth';

const COUNTRY_CODES = ['EG'] as const;

export default function RegisterForm() {
  const { register } = useAuth();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phoneCountry, setPhoneCountry] = useState('EG');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setFieldErrors({});

    if (password !== confirmPassword) {
      setFieldErrors({ confirmPassword: 'Passwords do not match' });
      return;
    }

    setIsLoading(true);

    try {
      await register({
        firstName,
        lastName,
        email,
        password,
        phone: phoneNumber
          ? { country: phoneCountry, number: phoneNumber }
          : undefined,
      });
    } catch (err: unknown) {
      const apiErr = err as ApiError;
      if (apiErr.errors) {
        const fields: Record<string, string> = {};
        for (const e of apiErr.errors) {
          fields[e.field] = e.message;
        }
        setFieldErrors(fields);
      } else {
        setError(apiErr.message || 'Registration failed');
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

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="First Name"
          placeholder="Neo"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          error={fieldErrors.firstName}
          required
        />
        <Input
          label="Last Name"
          placeholder="Anderson"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          error={fieldErrors.lastName}
          required
        />
      </div>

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

      <Input
        label="Retype Password"
        type="password"
        placeholder="••••••••"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        error={fieldErrors.confirmPassword}
        required
      />

      <ul className="space-y-1 font-mono text-[10px] leading-relaxed text-zinc-500">
        <li className={password.length >= 8 ? 'text-cyber-cyan' : ''}>
          {password.length >= 8 ? '>' : '-'} At least 8 characters
        </li>
        <li className={/[A-Z]/.test(password) ? 'text-cyber-cyan' : ''}>
          {/[A-Z]/.test(password) ? '>' : '-'} One uppercase letter
        </li>
        <li className={/[a-z]/.test(password) ? 'text-cyber-cyan' : ''}>
          {/[a-z]/.test(password) ? '>' : '-'} One lowercase letter
        </li>
        <li className={/\d/.test(password) ? 'text-cyber-cyan' : ''}>
          {/\d/.test(password) ? '>' : '-'} One digit
        </li>
        <li className={/[!@#$%^&*(),.?":{}|<>]/.test(password) ? 'text-cyber-cyan' : ''}>
          {/[!@#$%^&*(),.?":{}|<>]/.test(password) ? '>' : '-'} One special character
        </li>
      </ul>

      <div className="flex gap-2">
        <div className="w-24">
          <label className="mb-1.5 block font-mono text-xs tracking-widest uppercase text-cyber-cyan">
            Code
          </label>
          <select
            value={phoneCountry}
            onChange={(e) => setPhoneCountry(e.target.value)}
            className="w-full bg-cyber-dark border border-cyber-border px-3 py-3 font-mono text-sm text-foreground outline-none transition-all duration-300 focus:border-cyber-cyan focus:shadow-[0_0_10px_rgba(0,240,255,0.15)]"
          >
            {COUNTRY_CODES.map((c) => (
              <option key={c} value={c} className="bg-cyber-dark">
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="flex-1">
          <Input
            label="Phone (optional)"
            placeholder="01000000000"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            error={fieldErrors['phone.number']}
          />
        </div>
      </div>

      <Button type="submit" isLoading={isLoading}>
        CREATE ACCOUNT
      </Button>
    </form>
  );
}
