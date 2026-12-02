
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
    <div className="mb-12">

      {/* Section Number and Label */}
      <div className="mb-4 flex items-center gap-3">
        <span className="font-mono text-sm font-medium text-indigo-400">
          {number}
        </span>

        <span
          aria-hidden="true"
          className="h-px w-8 bg-indigo-500/50"
        />

        <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
          {label}
        </span>
      </div>

      {/* Section Title */}
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {/* Optional Section Description */}
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
