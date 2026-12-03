
import type { ReactNode } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

type SectionContainerProps = {
  id: string;
  children: ReactNode;
  variant?: "default" | "muted";
  className?: string;
};

export default function SectionContainer({
  id,
  children,
  variant = "default",
  className = "",
}: SectionContainerProps) {
  const backgroundClass =
    variant === "muted"
      ? "bg-zinc-900/20"
      : "bg-transparent";

  return (
    <section
      id={id}
      className={`relative border-t border-zinc-800/60 px-4 py-20 sm:px-6 sm:py-24 lg:py-28 ${backgroundClass} ${className}`}
    >
      <ScrollReveal className="mx-auto w-full max-w-7xl">
        {children}
      </ScrollReveal>
    </section>
  );
}
