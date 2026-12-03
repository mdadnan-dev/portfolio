
"use client";

import { useState, useId } from "react";

import {
  Cloud,
  Server,
  Brain,
  GitBranch,
  ExternalLink,
  ArrowUpRight,
  Check,
  CircleCheck,
  CircleDot,
  BookOpen,
  Star,
  ChevronDown,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import BentoCard from "@/components/ui/BentoCard";
import ProjectArchitecture from "@/components/ui/ProjectArchitecture";

import type {
  Project,
  ProjectCategory,
  ProjectStatus,
} from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  className?: string;
};

type CategoryStyle = {
  icon: LucideIcon;
  label: string;
  textColor: string;
  backgroundColor: string;
  borderColor: string;
};

const categoryStyles: Record<
  ProjectCategory,
  CategoryStyle
> = {
  research: {
    icon: Cloud,
    label: "Research",
    textColor: "text-indigo-400",
    backgroundColor: "bg-indigo-500/10",
    borderColor: "border-indigo-500/20",
  },

  "software-engineering": {
    icon: Server,
    label: "Software Engineering",
    textColor: "text-emerald-400",
    backgroundColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
  },

  "ai-ml": {
    icon: Brain,
    label: "AI & Machine Learning",
    textColor: "text-violet-400",
    backgroundColor: "bg-violet-500/10",
    borderColor: "border-violet-500/20",
  },
};

type StatusStyle = {
  icon: LucideIcon;
  label: string;
  className: string;
};

const statusStyles: Record<
  ProjectStatus,
  StatusStyle
> = {
  completed: {
    icon: CircleCheck,
    label: "Completed",
    className:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
  },

  "in-development": {
    icon: CircleDot,
    label: "In Development",
    className:
      "border-amber-500/20 bg-amber-500/10 text-amber-400",
  },

  learning: {
    icon: BookOpen,
    label: "Learning & Development",
    className:
      "border-violet-500/20 bg-violet-500/10 text-violet-400",
  },
};

export default function ProjectCard({
  project,
  className = "",
}: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const detailsId = useId();

  const category = categoryStyles[project.category];

  const status = statusStyles[project.status];

  const CategoryIcon = category.icon;

  const StatusIcon = status.icon;

  return (
    <BentoCard
      className={`
        h-full
        ${project.featured ? "border-indigo-500/25" : ""}
        ${className}
      `}
    >
      <article className="flex flex-col gap-6">

        {/* Project header */}

        <div className="flex flex-wrap items-start justify-between gap-3">

          <div
            className={`
              flex h-14 w-14 items-center justify-center
              rounded-xl border
              ${category.backgroundColor}
              ${category.borderColor}
            `}
          >
            <CategoryIcon
              aria-hidden="true"
              className={`h-7 w-7 ${category.textColor}`}
            />
          </div>

          <span
            className={`
              inline-flex items-center gap-1.5
              rounded-full border px-3 py-1.5
              text-xs font-medium
              ${status.className}
            `}
          >
            <StatusIcon
              aria-hidden="true"
              className="h-3.5 w-3.5"
            />

            {status.label}
          </span>

        </div>

        {/* Project identity */}

        <div>

          {project.featured && (
            <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-indigo-400">

              <Star
                aria-hidden="true"
                className="h-3.5 w-3.5"
              />

              Featured Project

            </div>
          )}

          <div
            className={`
              mb-2 text-xs font-medium uppercase tracking-wider
              ${category.textColor}
            `}
          >
            {category.label}
          </div>

          <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            {project.title}
          </h3>

          <p className="mt-2 text-sm font-medium text-zinc-400">
            {project.subtitle}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            {project.description}
          </p>

        </div>

        {/* Engineering highlights */}

        <div className="border-t border-zinc-800 pt-5">

          <h4 className="mb-3 text-sm font-semibold text-zinc-200">
            Engineering Highlights
          </h4>

          <ul className="space-y-2.5">

            {project.highlights
              .slice(0, 3)
              .map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5"
                >

                  <Check
                    aria-hidden="true"
                    className={`
                      mt-0.5 h-4 w-4 shrink-0
                      ${category.textColor}
                    `}
                  />

                  <span className="text-sm leading-relaxed text-zinc-400">
                    {highlight}
                  </span>

                </li>
              ))}

          </ul>

        </div>

        {/* Technology badges */}

        <div>

          <h4 className="mb-3 text-sm font-semibold text-zinc-200">
            Technologies & Concepts
          </h4>

          <div className="flex flex-wrap gap-2">

            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="
                  rounded-md border border-zinc-800
                  bg-zinc-950/70 px-2.5 py-1.5
                  font-mono text-xs text-zinc-300
                  transition-colors
                  hover:border-indigo-500/30
                  hover:text-white
                "
              >
                {technology}
              </span>
            ))}

          </div>

        </div>

        {/* Expandable project case study */}

        <div
          id={detailsId}
          hidden={!isExpanded}
          className="space-y-5 rounded-xl border border-zinc-800 bg-zinc-950/50 p-4 sm:p-5"
        >

          <div>

            <h4 className="mb-2 text-sm font-semibold text-white">
              The Problem
            </h4>

            <p className="text-sm leading-relaxed text-zinc-400">
              {project.problem}
            </p>

          </div>

          <div>

            <h4 className="mb-2 text-sm font-semibold text-white">
              Engineering Approach
            </h4>

            <p className="text-sm leading-relaxed text-zinc-400">
              {project.approach}
            </p>

          </div>

          <div>

            <h4 className="mb-3 text-sm font-semibold text-white">
              All Engineering Highlights
            </h4>

            <ul className="space-y-2">

              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2"
                >

                  <Check
                    aria-hidden="true"
                    className={`mt-0.5 h-4 w-4 shrink-0 ${category.textColor}`}
                  />

                  <span className="text-sm leading-relaxed text-zinc-400">
                    {highlight}
                  </span>

                </li>
              ))}

            </ul>

          </div>

          <div>

            <h4 className="mb-3 text-sm font-semibold text-white">
              Outcomes & Progress
            </h4>

            <ul className="space-y-2">

              {project.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2"
                >

                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  />

                  <span className="text-sm leading-relaxed text-zinc-400">
                    {outcome}
                  </span>

                </li>
              ))}

            </ul>

          </div>

        </div>

        {/* Project architecture */}

            {project.architecture &&
              project.architecture.length > 0 && (
                <ProjectArchitecture
                  steps={project.architecture}
                />
              )}



        {/* Project actions */}

        <div className="flex flex-wrap items-center gap-4 border-t border-zinc-800 pt-5">

          <button
            type="button"
            aria-expanded={isExpanded}
            aria-controls={detailsId}
            onClick={() => setIsExpanded((previous) => !previous)}
            className={`
              inline-flex items-center gap-2
              rounded-md py-2 text-sm font-medium
              transition-colors hover:text-white
              ${category.textColor}
            `}
          >

            {isExpanded
              ? "Hide Project Details"
              : "Explore Project Details"}

            <ChevronDown
              aria-hidden="true"
              className={`
                h-4 w-4 transition-transform duration-300
                motion-reduce:transition-none
                ${isExpanded ? "rotate-180" : ""}
              `}
            />

          </button>

          {project.links.map((link) => {

            const LinkIcon =
              link.type === "github"
                ? GitBranch
                : ExternalLink;

            return (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.label} (opens in a new tab)`}
                className="
                  inline-flex items-center gap-2
                  rounded-md py-2 text-sm font-medium
                  text-zinc-400 transition-colors
                  hover:text-white
                "
              >

                <LinkIcon
                  aria-hidden="true"
                  className="h-4 w-4"
                />

                {link.label}

                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5"
                />

              </a>
            );
          })}

        </div>

      </article>
    </BentoCard>
  );
}
