'use client';

import { type ButtonHTMLAttributes, type ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  isLoading?: boolean;
  children: ReactNode;
}

export default function Button({
  variant = 'primary',
  isLoading,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const base =
    'relative inline-flex items-center justify-center gap-2 font-mono text-sm font-semibold tracking-wider uppercase px-8 py-3 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants: Record<string, string> = {
    primary:
      'bg-cyber-cyan text-black hover:shadow-[0_0_15px_#00f0ff] active:shadow-[0_0_25px_#00f0ff] border border-cyber-cyan',
    secondary:
      'bg-transparent text-cyber-cyan border border-cyber-cyan hover:bg-cyber-cyan/10 hover:shadow-[0_0_10px_#00f0ff]',
    ghost:
      'bg-transparent text-cyber-cyan border border-transparent hover:border-cyber-cyan/30 hover:bg-cyber-cyan/5',
  };

  return (
    <button
      className={`${base} ${variants[variant] || variants.primary} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <span className="absolute inset-0 flex items-center justify-center bg-inherit">
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        </span>
      )}
      <span className={isLoading ? 'invisible' : ''}>{children}</span>
    </button>
  );
}
