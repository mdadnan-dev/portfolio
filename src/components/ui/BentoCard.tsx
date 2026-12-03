
import type { ReactNode } from "react";

type BentoCardProps = {
  children: ReactNode;
  className?: string;
};

export default function BentoCard({
  children,
  className = "",
}: BentoCardProps) {
  return (
    <div
      className={`group relative min-w-0 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm transition-[transform,background-color,border-color,box-shadow] duration-300 ease-out hover:border-indigo-500/40 hover:bg-zinc-900/80 hover:shadow-[0_8px_32px_rgba(99,102,241,0.08)] focus-within:border-indigo-500/40 focus-within:bg-zinc-900/80 motion-safe:[@media(hover:hover)]:hover:-translate-y-1 motion-reduce:transition-none sm:p-8 ${className}`}
    >

      {/* Subtle Background Highlight */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none"
      />

      {/* Top Border Highlight */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none"
      />

      {/* Card Content */}

      <div className="relative z-10">
        {children}
      </div>

    </div>
  );
}
