
"use client";

import { useState } from "react";

import {
  FolderCode,
  ArrowUpRight,
  Layers,
  Cloud,
  Server,
  Brain,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";

import { projects } from "@/data/projects";
import type { ProjectCategory } from "@/data/projects";
import SectionContainer from "@/components/ui/SectionContainer";

type ProjectFilter = "all" | ProjectCategory;

type FilterOption = {
  id: ProjectFilter;
  label: string;
  icon: LucideIcon;
};

const filters: FilterOption[] = [
  {
    id: "all",
    label: "All Projects",
    icon: Layers,
  },
  {
    id: "research",
    label: "Research",
    icon: Cloud,
  },
  {
    id: "software-engineering",
    label: "Software Engineering",
    icon: Server,
  },
  {
    id: "ai-ml",
    label: "AI & Machine Learning",
    icon: Brain,
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilter>("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  const featuredProjects = filteredProjects.filter(
    (project) => project.featured
  );

  const additionalProjects = filteredProjects.filter(
    (project) => !project.featured
  );

  return (
    <SectionContainer
      id="projects"
      className="
        relative border-t border-zinc-800/60
        px-4 py-20 sm:px-6 sm:py-28
      "
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}

        <SectionHeading
          number="03"
          label="Featured Projects"
          title="Engineering in action."
          description="Exploring complex problems through software engineering, intelligent systems, and cloud-native technologies."
        />

        {/* Projects overview */}

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10">

              <FolderCode
                aria-hidden="true"
                className="h-5 w-5 text-indigo-400"
              />

            </div>

            <div>

              <p className="text-sm font-semibold text-zinc-200">
                Selected Engineering Work
              </p>

              <p className="mt-1 text-xs text-zinc-400">
                {projects.length} projects across{" "}
                {new Set(projects.map((project) => project.category)).size}{" "}
                engineering domains
              </p>

            </div>

          </div>

          <a
            href="https://github.com/mdadnan-dev"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View GitHub profile (opens in a new tab)"
            className="
              inline-flex items-center gap-2
              rounded-lg border border-zinc-800
              bg-zinc-900/50 px-4 py-2.5
              text-sm font-medium text-zinc-300
              transition-colors
              hover:border-indigo-500/40
              hover:text-white
            "
          >
            View GitHub Profile

            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4"
            />

          </a>

        </div>

        {/* Project category filters */}

        <div
          role="group"
          aria-label="Filter projects by category"
          className="mb-6 flex flex-wrap gap-2"
        >

          {filters.map((filter) => {

            const Icon = filter.icon;

            const isActive =
              activeFilter === filter.id;

            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`
                  inline-flex items-center gap-2
                  rounded-full border px-4 py-2.5
                  text-sm font-medium
                  transition-colors duration-200
                  motion-reduce:transition-none
                  ${
                    isActive
                      ? "border-indigo-500/40 bg-indigo-500/10 text-indigo-300"
                      : "border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-600 hover:text-white"
                  }
                `}
              >

                <Icon
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0"
                />

                {filter.label}

              </button>
            );
          })}

        </div>

        {/* Filter results counter */}

        <p
          aria-live="polite"
          aria-atomic="true"
          className="mb-6 text-sm text-zinc-400"
        >
          Showing {filteredProjects.length} of{" "}
          {projects.length} projects
        </p>

        {/* Featured projects */}

        {featuredProjects.length > 0 && (
          <div className="grid grid-cols-1 gap-6">

            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
              />
            ))}

          </div>
        )}

        {/* Additional engineering projects */}

        {additionalProjects.length > 0 && (
          <div
            className={`
              grid grid-cols-1 gap-6 lg:grid-cols-2
              ${featuredProjects.length > 0 ? "mt-6" : ""}
            `}
          >

            {additionalProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                className={
                  additionalProjects.length === 1
                    ? "lg:col-span-2"
                    : ""
                }
              />
            ))}

          </div>
        )}

        {/* Empty state */}

        {filteredProjects.length === 0 && (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-10 text-center">

            <FolderCode
              aria-hidden="true"
              className="mx-auto mb-4 h-10 w-10 text-zinc-500"
            />

            <h3 className="text-lg font-semibold text-white">
              No projects found
            </h3>

            <p className="mt-2 text-sm text-zinc-400">
              Try selecting a different project category.
            </p>

            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className="
                mt-5 rounded-lg border border-indigo-500/30
                bg-indigo-500/10 px-4 py-2.5
                text-sm font-medium text-indigo-300
                transition-colors hover:bg-indigo-500/20
              "
            >
              View All Projects
            </button>

          </div>
        )}

        {/* Engineering philosophy */}

        <div className="mt-8 flex items-start gap-3 rounded-xl border border-zinc-800/60 bg-zinc-900/30 p-4 sm:p-5">

          <div
            aria-hidden="true"
            className="mt-2 h-2 w-2 shrink-0 rounded-full bg-indigo-400"
          />

          <p className="text-sm leading-relaxed text-zinc-400">
            Each project represents an opportunity to explore
            new technologies, solve meaningful problems,
            and improve my engineering practices through
            continuous learning and experimentation.
          </p>

        </div>

      </div>
    </SectionContainer>
  );
}
