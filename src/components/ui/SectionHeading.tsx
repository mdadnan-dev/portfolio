
type SectionHeadingProps = {
  number: string;
  label: string;
  title: string;
  description?: string;
};

export default function SectionHeading({
  number,
  label,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-3xl sm:mb-14">

      {/* Section Number and Label */}

      <div className="mb-5 flex items-center gap-3">

        <span className="font-mono text-sm font-medium tabular-nums text-indigo-400">
          {number}
        </span>

        <span
          aria-hidden="true"
          className="h-px w-8 shrink-0 bg-indigo-500/50"
        />

        <span className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-zinc-400">
          {label}
        </span>

      </div>

      {/* Section Title */}

      <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {/* Section Description */}

      {description && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          {description}
        </p>
      )}

    </div>
  );
}
