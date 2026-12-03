
import { ArrowRight, ArrowDown, Network } from "lucide-react";

type ProjectArchitectureProps = {
  steps: string[];
};

export default function ProjectArchitecture({
  steps,
}: ProjectArchitectureProps) {
  if (steps.length === 0) {
    return null;
  }

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4 sm:p-5">

      <div className="mb-5 flex items-center gap-2">

        <Network
          aria-hidden="true"
          className="h-4 w-4 text-indigo-400"
        />

        <h4 className="text-sm font-semibold text-zinc-200">
          System Overview
        </h4>

      </div>

      <ol className="flex flex-col items-stretch gap-2 xl:flex-row xl:items-center">

        {steps.map((step, index) => (
          <li
            key={`${index}-${step}`}
            className="flex min-w-0 flex-1 flex-col items-center gap-2 xl:flex-row"
          >

            <div className="flex min-h-16 w-full flex-1 flex-col items-center justify-center rounded-lg border border-indigo-500/20 bg-indigo-500/5 px-3 py-3 text-center">

              <span className="mb-1 font-mono text-xs text-indigo-400">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="break-words text-xs font-medium leading-relaxed text-zinc-300">
                {step}
              </span>

            </div>

            {index < steps.length - 1 && (
              <>
                <ArrowRight
                  aria-hidden="true"
                  className="hidden h-4 w-4 shrink-0 text-zinc-500 xl:block"
                />

                <ArrowDown
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-zinc-500 xl:hidden"
                />
              </>
            )}

          </li>
        ))}

      </ol>

      <p className="mt-4 text-xs leading-relaxed text-zinc-400">
        Simplified conceptual overview of the project.
      </p>

    </div>
  );
}
