'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { useAuth } from '@/lib/context/AuthContext';

const features = [
  { label: 'PROCESSORS', icon: 'CPU' },
  { label: 'GRAPHICS', icon: 'GPU' },
  { label: 'MEMORY', icon: 'RAM' },
  { label: 'STORAGE', icon: 'SSD' },
  { label: 'COOLING', icon: 'FAN' },
  { label: 'POWER', icon: 'PSU' },
];

export default function Home() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <div className="flex flex-col">
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4">
        <div className="cyber-grid-bg pointer-events-none absolute inset-0 opacity-20" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="cyber-neon mb-4 font-mono text-xs tracking-[0.3em] text-cyber-magenta">
            WELCOME TO THE FUTURE OF PC BUILDING
          </p>

          <h1 className="cyber-glitch mb-6 font-mono text-5xl font-black tracking-tight text-cyber-cyan md:text-7xl">
            FORGE YOUR RIG
          </h1>

          <div className="mx-auto mb-8 h-px max-w-md bg-gradient-to-r from-transparent via-cyber-cyan to-transparent" />

          <p className="mx-auto mb-10 max-w-2xl font-mono text-sm leading-relaxed text-zinc-400">
            Premium PC components engineered for the cyber frontier. From
            bleeding-edge GPUs to quantum-cooled processors — build a machine
            that transcends reality.
          </p>

          <div className="flex items-center justify-center gap-4">
            {!isLoading && isAuthenticated ? (
              <Link href="/shop">
                <Button>ENTER THE FORGE</Button>
              </Link>
            ) : (
              <>
              <Link href="/register">
                <Button>GET STARTED</Button>
              </Link>
              <Link href="/login">
                <Button variant="secondary">EXPLORE</Button>
              </Link>
              </>
            )}
          </div>
        </div>

        <div className="absolute bottom-10 flex gap-6">
          {features.map((f) => (
            <span
              key={f.label}
              className="cyber-neon font-mono text-[10px] tracking-[0.2em] text-zinc-600"
            >
              [{f.label}]
            </span>
          ))}
        </div>
      </section>

      <section className="border-t border-cyber-border bg-cyber-dark/50 px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="cyber-glitch mb-16 text-center font-mono text-3xl font-bold tracking-widest text-cyber-cyan">
            SPECIFICATIONS
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'NEXT-GEN PERFORMANCE',
                desc: 'Latest architecture processors and graphics cards pushing the boundaries of what\'s possible.',
              },
              {
                title: 'AUGMENTED COOLING',
                desc: 'Advanced thermal solutions with RGB neural-link synchronization for peak efficiency.',
              },
              {
                title: 'NEURAL INTERFACE',
                desc: 'Lightning-fast storage and memory subsystems with quantum-ready bandwidth.',
              },
            ].map((spec) => (
              <Card key={spec.title} className="p-6 transition-all duration-300 hover:border-cyber-cyan hover:shadow-[0_0_20px_rgba(0,240,255,0.1)]">
                <div className="mb-4 h-px bg-gradient-to-r from-cyber-cyan to-transparent" />
                <h3 className="mb-3 font-mono text-sm font-bold tracking-wider text-cyber-cyan">
                  &gt; {spec.title}
                </h3>
                <p className="font-mono text-xs leading-relaxed text-zinc-500">
                  {spec.desc}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
