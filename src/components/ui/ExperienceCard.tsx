
"use client";

import { useState, useId } from "react";

import {
  CalendarDays,
  MapPin,
  Check,
  CircleDot,
  BriefcaseBusiness,
  FlaskConical,
  Code2,
  Users,
  TrendingUp,
  ChevronDown,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import BentoCard from "@/components/ui/BentoCard";

import type {
  Experience,
  ExperienceCategory,
} from "@/data/experience";

type ExperienceCardProps = {
  experience: Experience;
};

type CategoryStyle = {
  label: string;
  icon: LucideIcon;
  textColor: string;
  backgroundColor: string;
  borderColor: string;
};

const categoryStyles: Record<
  ExperienceCategory,
  CategoryStyle
> = {
  research: {
    label: "Research",
    icon: FlaskConical,
    textColor: "text-indigo-400",
    backgroundColor: "bg-indigo-500/10",
    borderColor: "border-indigo-500/20",
  },

  "software-engineering": {
    label: "Software Engineering",
    icon: Code2,
    textColor: "text-cyan-400",
    backgroundColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/20",
  },

  leadership: {
    label: "Leadership",
    icon: Users,
    textColor: "text-emerald-400",
    backgroundColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
  },

  professional: {
    label: "Professional",
    icon: BriefcaseBusiness,
    textColor: "text-violet-400",
    backgroundColor: "bg-violet-500/10",
    borderColor: "border-violet-500/20",
  },
};

export default function ExperienceCard({
  experience,
}: ExperienceCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const detailsId = useId();

  const category = categoryStyles[experience.category];

  const CategoryIcon = category.icon;

  const isCurrent = experience.endDate === null;

  const visibleSkills = experience.skills.slice(0, 4);

  const additionalSkills = experience.skills.slice(4);

  return (
    <BentoCard
      className={
        experience.featured
          ? "border-indigo-500/20"
          : ""
      }
    >
      <article className="space-y-6">

        {/* Experience category and status */}

        <div className="flex flex-wrap items-center justify-between gap-3">

          <div
            className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium ${category.textColor} ${category.backgroundColor} ${category.borderColor}`}
          >
            <CategoryIcon
              aria-hidden="true"
              className="h-4 w-4"
            />

            {category.label}
          </div>

          {isCurrent && (
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400">

              <CircleDot
                aria-hidden="true"
                className="h-3.5 w-3.5"
              />

              Current Role
            </span>
          )}

        </div>

        {/* Role and organization */}

        <div>

          <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            {experience.role}
          </h3>

          <p className={`mt-2 font-medium ${category.textColor}`}>
            {experience.organization}
          </p>

          {experience.department && (
            <p className="mt-1 text-sm text-zinc-400">
              {experience.department}
            </p>
          )}

        </div>

        {/* Employment dates and location */}

        <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-zinc-400">

          <span className="inline-flex items-center gap-2">

            <CalendarDays
              aria-hidden="true"
              className="h-4 w-4 shrink-0"
            />

            {experience.startDate} –{" "}
            {experience.endDate ?? "Present"}

          </span>

          <span className="inline-flex items-center gap-2">

            <MapPin
              aria-hidden="true"
              className="h-4 w-4 shrink-0"
            />

            {experience.location}

          </span>

        </div>

        {/* Professional summary */}

        <p className="leading-relaxed text-zinc-400">
          {experience.description}
        </p>

        {/* Key skills visible by default */}

        <div>

          <h4 className="mb-3 text-sm font-semibold text-white">
            Key Skills
          </h4>

          <div className="flex flex-wrap gap-2">

            {visibleSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-zinc-800 bg-zinc-800/50 px-3 py-1.5 text-xs font-medium text-zinc-300"
              >
                {skill}
              </span>
            ))}

            {!isExpanded && additionalSkills.length > 0 && (
              <span className="rounded-lg border border-zinc-800 bg-zinc-950/50 px-3 py-1.5 text-xs font-medium text-zinc-400">
                +{additionalSkills.length} more
              </span>
            )}

          </div>

        </div>

        {/* Expandable experience details */}

        <div
          id={detailsId}
          hidden={!isExpanded}
          className="space-y-6"
        >

          {/* Key responsibilities */}

          <div className="border-t border-zinc-800 pt-5">

            <h4 className="mb-4 text-sm font-semibold text-white">
              Key Responsibilities
            </h4>

            <ul className="space-y-3">

              {experience.responsibilities.map(
                (responsibility) => (
                  <li
                    key={responsibility}
                    className="flex items-start gap-3 text-sm leading-relaxed text-zinc-400"
                  >
                    <Check
                      aria-hidden="true"
                      className={`mt-0.5 h-4 w-4 shrink-0 ${category.textColor}`}
                    />

                    <span>{responsibility}</span>

                  </li>
                )
              )}

            </ul>

          </div>

          {/* Professional contributions */}

          {experience.contributions.length > 0 && (
            <div className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4 sm:p-5">

              <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">

                <TrendingUp
                  aria-hidden="true"
                  className="h-4 w-4 text-emerald-400"
                />

                Professional Contributions

              </h4>

              <ul className="space-y-3">

                {experience.contributions.map(
                  (contribution) => (
                    <li
                      key={contribution}
                      className="flex items-start gap-3 text-sm leading-relaxed text-zinc-400"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      />

                      <span>{contribution}</span>

                    </li>
                  )
                )}

              </ul>

            </div>
          )}

          {/* Additional professional skills */}

          {additionalSkills.length > 0 && (
            <div className="border-t border-zinc-800 pt-5">

              <h4 className="mb-3 text-sm font-semibold text-white">
                Additional Skills & Competencies
              </h4>

              <div className="flex flex-wrap gap-2">

                {additionalSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-zinc-800 bg-zinc-800/50 px-3 py-1.5 text-xs font-medium text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}

              </div>

            </div>
          )}

        </div>

        {/* Expand and collapse button */}

        <div className="border-t border-zinc-800 pt-5">

          <button
            type="button"
            onClick={() => setIsExpanded((previous) => !previous)}
            aria-expanded={isExpanded}
            aria-controls={detailsId}
            aria-label={`${isExpanded ? "Show less" : "Explore experience details"} for ${experience.role}`}
            className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md text-sm font-medium transition-colors hover:text-white ${category.textColor}`}
          >

            {isExpanded
              ? "Show Less"
              : "Explore Experience Details"}

            <ChevronDown
              aria-hidden="true"
              className={`h-4 w-4 transition-transform duration-300 motion-reduce:transition-none ${isExpanded ? "rotate-180" : "rotate-0"}`}
            />

          </button>

        </div>

      </article>
    </BentoCard>
  );
}
