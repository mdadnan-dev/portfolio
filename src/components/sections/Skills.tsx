
"use client";

import { useState } from "react";

import {
  Code2,
  Monitor,
  Server,
  Brain,
  Cloud,
  Database,
  Terminal,
  ShieldCheck,
  Layers,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";
import BentoCard from "@/components/ui/BentoCard";

import { skillCategories } from "@/data/skills";
import type { SkillCategoryId } from "@/data/skills";
import SectionContainer from "@/components/ui/SectionContainer";

type Filter = "all" | SkillCategoryId;

type CategoryStyle = {
  icon: LucideIcon;
  iconColor: string;
  iconBackground: string;
  iconBorder: string;
};

const categoryStyles: Record<SkillCategoryId, CategoryStyle> = {
  languages: {
    icon: Code2,
    iconColor: "text-indigo-400",
    iconBackground: "bg-indigo-500/10",
    iconBorder: "border-indigo-500/20",
  },
  frontend: {
    icon: Monitor,
    iconColor: "text-cyan-400",
    iconBackground: "bg-cyan-500/10",
    iconBorder: "border-cyan-500/20",
  },
  backend: {
    icon: Server,
    iconColor: "text-emerald-400",
    iconBackground: "bg-emerald-500/10",
    iconBorder: "border-emerald-500/20",
  },
  "ai-ml": {
    icon: Brain,
    iconColor: "text-violet-400",
    iconBackground: "bg-violet-500/10",
    iconBorder: "border-violet-500/20",
  },
  cloud: {
    icon: Cloud,
    iconColor: "text-blue-400",
    iconBackground: "bg-blue-500/10",
    iconBorder: "border-blue-500/20",
  },
  databases: {
    icon: Database,
    iconColor: "text-amber-400",
    iconBackground: "bg-amber-500/10",
    iconBorder: "border-amber-500/20",
  },
  tools: {
    icon: Terminal,
    iconColor: "text-pink-400",
    iconBackground: "bg-pink-500/10",
    iconBorder: "border-pink-500/20",
  },
  testing: {
    icon: ShieldCheck,
    iconColor: "text-teal-400",
    iconBackground: "bg-teal-500/10",
    iconBorder: "border-teal-500/20",
  },
};

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All Skills" },
  { id: "languages", label: "Languages" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "ai-ml", label: "AI / ML" },
  { id: "cloud", label: "Cloud" },
  { id: "databases", label: "Databases" },
  { id: "tools", label: "Tools" },
  { id: "testing", label: "Testing" },
];

export default function Skills() {
  const [activeFilter, setActiveFilter] =
    useState<Filter>("all");

  const filteredCategories =
    activeFilter === "all"
      ? skillCategories
      : skillCategories.filter(
          (category) => category.id === activeFilter
        );

  const totalSkills = skillCategories.reduce(
    (total, category) => total + category.skills.length,
    0
  );

  return (
    <SectionContainer
      id="skills"
      className="relative border-t border-zinc-800/60 bg-zinc-900/20 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <SectionHeading
          number="02"
          label="Technical Skills"
          title="My engineering toolkit."
          description="Technologies and tools I use to build reliable, intelligent, and scalable solutions."
        />

        {/* Skills Overview */}
        <div className="mb-8 flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-400">
          <Layers
            aria-hidden="true"
            className="h-4 w-4 text-indigo-400"
          />

          <span>
            {skillCategories.length} technical categories
          </span>

          <span aria-hidden="true">·</span>

          <span>{totalSkills} technologies and tools</span>
        </div>

        {/* Category Filters */}
        <div
          role="group"
          aria-label="Filter technical skills"
          className="mb-10 flex flex-wrap gap-2"
        >
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              aria-pressed={activeFilter === filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`
                cursor-pointer rounded-full border
                px-4 py-2.5 text-xs font-medium
                transition-colors duration-300 sm:text-sm
                ${
                  activeFilter === filter.id
                    ? "border-indigo-500 bg-indigo-500/15 text-indigo-300"
                    : "border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-indigo-500/30 hover:text-white"
                }
              `}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Technical Skills Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {filteredCategories.map((category) => {
            const style = categoryStyles[category.id];
            const Icon = style.icon;

            return (
                 <BentoCard key={category.id}
                  className={activeFilter === "all" ? "": "md:col-span-2 xl:col-span-2"}>

                {/* Category Icon */}
                <div
                  className={`
                    mb-6 flex h-12 w-12 items-center
                    justify-center rounded-xl border
                    ${style.iconBackground}
                    ${style.iconBorder}
                  `}
                >
                  <Icon
                    aria-hidden="true"
                    className={`h-6 w-6 ${style.iconColor}`}
                  />
                </div>

                {/* Category Title */}
                <h3 className="mb-3 text-lg font-semibold text-white">
                  {category.title}
                </h3>

                {/* Category Description */}
                <p className="mb-6 text-sm leading-relaxed text-zinc-400">
                  {category.description}
                </p>

                {/* Technology Badges */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="
                        rounded-lg border border-zinc-800
                        bg-zinc-950/50 px-3 py-2
                        text-xs font-medium text-zinc-300
                        transition-colors duration-300
                        hover:border-indigo-500/30
                        hover:text-indigo-300
                      "
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Technology Count */}
                <div className="mt-6 border-t border-zinc-800 pt-4">
                  <span className="font-mono text-xs text-zinc-400">
                    {category.skills.length}{" "}
                    {category.skills.length === 1
                      ? "technology"
                      : "technologies"}
                  </span>
                </div>

              </BentoCard>
            );
          })}
        </div>

        {/* Filter Results */}
        <p
          aria-live="polite"
          className="mt-6 font-mono text-xs text-zinc-400"
        >
          Showing {filteredCategories.length} of{" "}
          {skillCategories.length} categories
        </p>

      </div>
    </SectionContainer>
  );
}
