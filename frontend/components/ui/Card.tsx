import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`border border-cyber-border bg-cyber-card/80 backdrop-blur-sm ${className}`}
    >
      {children}
    </div>
  );
}
