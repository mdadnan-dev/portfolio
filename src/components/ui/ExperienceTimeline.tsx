
import {
  FlaskConical,
  Code2,
  Users,
  BriefcaseBusiness,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import ExperienceCard from "@/components/ui/ExperienceCard";

import type {
  Experience,
  ExperienceCategory,
} from "@/data/experience";

type ExperienceTimelineProps = {
  experiences: Experience[];
};

type TimelineStyle = {
  icon: LucideIcon;
  className: string;
};

const timelineStyles: Record<
  ExperienceCategory,
  TimelineStyle
> = {
  research: {
    icon: FlaskConical,
    className:
      "border-indigo-500/30 bg-indigo-950 text-indigo-400",
  },

  "software-engineering": {
    icon: Code2,
    className:
      "border-cyan-500/30 bg-cyan-950 text-cyan-400",
  },

  leadership: {
    icon: Users,
    className:
      "border-emerald-500/30 bg-emerald-950 text-emerald-400",
  },

  professional: {
    icon: BriefcaseBusiness,
    className:
      "border-violet-500/30 bg-violet-950 text-violet-400",
  },
};

export default function ExperienceTimeline({
  experiences,
}: ExperienceTimelineProps) {
  if (experiences.length === 0) {
    return (
      <p className="text-sm text-zinc-400">
        Professional experience will be added soon.
      </p>
    );
  }

  return (
    <div className="relative">

      {/* Vertical timeline connector */}

      <div
        aria-hidden="true"
        className="absolute bottom-6 left-6 top-6 hidden w-px bg-gradient-to-b from-indigo-500/50 via-zinc-700 to-transparent sm:block"/>

      {/* Timeline entries */}

      <ol className="relative space-y-8">

        {experiences.map((experience) => {
          const style =
            timelineStyles[experience.category];

          const TimelineIcon = style.icon;

          return (
            <li
              key={experience.id}
              className="relative grid min-w-0 grid-cols-1 items-start gap-3 sm:grid-cols-[48px_minmax(0,1fr)] sm:gap-6">

              {/* Timeline marker */}

              <div
                aria-hidden="true"
                className={`relative z-10 hidden h-12 w-12 items-center justify-center rounded-xl border sm:flex ${style.className}`}>
                <TimelineIcon className="h-5 w-5" />
              </div>

              {/* Experience content */}

              <div className="min-w-0">
                <ExperienceCard
                  experience={experience}
                />
              </div>

            </li>
          );
        })}

      </ol>

    </div>
  );
}
