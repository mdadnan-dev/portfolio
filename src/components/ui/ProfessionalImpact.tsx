
import {
  FlaskConical,
  Users,
  Brain,
  MessagesSquare,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import BentoCard from "@/components/ui/BentoCard";

import { professionalImpacts } from "@/data/impact";
import type { ImpactCategory } from "@/data/impact";

type ImpactStyle = {
  icon: LucideIcon;
  color: string;
  background: string;
  border: string;
};

const impactStyles: Record<ImpactCategory, ImpactStyle> = {
  research: {
    icon: FlaskConical,
    color: "text-indigo-400",
    background: "bg-indigo-500/10",
    border: "border-indigo-500/20",
  },

  leadership: {
    icon: Users,
    color: "text-emerald-400",
    background: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },

  "problem-solving": {
    icon: Brain,
    color: "text-violet-400",
    background: "bg-violet-500/10",
    border: "border-violet-500/20",
  },

  communication: {
    icon: MessagesSquare,
    color: "text-cyan-400",
    background: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
};

export default function ProfessionalImpact() {
  return (
    <div className="mt-16 sm:mt-20">

      {/* Subsection heading */}

      <div className="mb-8">

        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-indigo-400">
          Beyond the Job Title
        </p>

        <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          How I create value.
        </h3>

        <p className="mt-3 max-w-2xl leading-relaxed text-zinc-400">
          Combining technical expertise with collaboration,
          leadership, and problem-solving.
        </p>

      </div>

      {/* Professional impact cards */}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

        {professionalImpacts.map((impact) => {
          const style = impactStyles[impact.category];

          const ImpactIcon = style.icon;

          return (
            <BentoCard
              key={impact.id}
              className="h-full"
            >

              <article className="space-y-5">

                {/* Category icon */}

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border ${style.background} ${style.border}`}
                >
                  <ImpactIcon
                    aria-hidden="true"
                    className={`h-6 w-6 ${style.color}`}
                  />
                </div>

                {/* Title and description */}

                <div>

                  <h4 className="text-lg font-semibold tracking-tight text-white">
                    {impact.title}
                  </h4>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                    {impact.description}
                  </p>

                </div>

                {/* Professional skills */}

                <div className="flex flex-wrap gap-2 border-t border-zinc-800 pt-4">

                  {impact.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-zinc-800 bg-zinc-800/50 px-3 py-1.5 text-xs font-medium text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}

                </div>

              </article>

            </BentoCard>
          );
        })}

      </div>

    </div>
  );
}
