'use client';

import { type InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="font-mono text-xs tracking-widest uppercase text-cyber-cyan"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`w-full bg-cyber-dark border px-4 py-3 font-mono text-sm text-foreground outline-none transition-all duration-300 placeholder:text-zinc-600 focus:border-cyber-cyan focus:shadow-[0_0_10px_rgba(0,240,255,0.15)] ${
            error
              ? 'border-cyber-magenta shadow-[0_0_10px_rgba(255,0,128,0.15)]'
              : 'border-cyber-border'
          } ${className}`}
          {...props}
        />
        {error && (
          <span className="font-mono text-xs text-cyber-magenta">{error}</span>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';

export default Input;
