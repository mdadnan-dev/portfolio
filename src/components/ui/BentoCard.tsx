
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
      className={`
        group relative min-w-0 overflow-hidden
        rounded-2xl border border-zinc-800
        bg-zinc-900/50
        p-6 sm:p-8
        backdrop-blur-sm
        transition-[transform,background-color,border-color,box-shadow]
        duration-300 ease-out
        hover:border-indigo-500/30
        hover:bg-zinc-900/80
        hover:shadow-[0_0_40px_rgba(99,102,241,0.08)]
        motion-safe:hover:-translate-y-1
        motion-reduce:transition-none
        ${className}
      `}
    >
      {/* Decorative Hover Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-gradient-to-br from-indigo-500/10
          via-transparent to-transparent
          opacity-0 transition-opacity duration-300
          group-hover:opacity-100
          motion-reduce:transition-none
        "
      />

      {/* Decorative Top Accent */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-x-0 top-0
          h-px bg-gradient-to-r
          from-transparent via-indigo-400/50
          to-transparent opacity-0
          transition-opacity duration-300
          group-hover:opacity-100
          motion-reduce:transition-none
        "
      />

      {/* Card Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
