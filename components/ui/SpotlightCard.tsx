'use client';

import { useRef, type PointerEvent, type ReactNode } from 'react';

// Glass card with a soft glow that follows the pointer
export default function SpotlightCard({
  children,
  className = '',
  color = '62 220 255',
}: {
  children: ReactNode;
  className?: string;
  /** RGB triplet of the glow */
  color?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className={`group relative overflow-hidden rounded-2xl glass transition-colors duration-300 hover:border-white/20 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgb(${color} / 0.12), transparent 60%)`,
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
