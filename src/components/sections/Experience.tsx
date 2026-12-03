
import {
  BriefcaseBusiness,
  CircleDot,
  Layers,
} from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";
import BentoCard from "@/components/ui/BentoCard";
import ExperienceTimeline from "@/components/ui/ExperienceTimeline";

import { experiences } from "@/data/experience";
import ProfessionalImpact from "@/components/ui/ProfessionalImpact";
import SectionContainer from "@/components/ui/SectionContainer";

export default function Experience() {
  const totalRoles = experiences.length;

  const currentRoles = experiences.filter(
    (experience) => experience.endDate === null
  ).length;

  const totalDomains = new Set(
    experiences.map((experience) => experience.category)
  ).size;

  const statistics = [
    {
      id: "professional-roles",
      label: "Professional Roles",
      value: totalRoles,
      icon: BriefcaseBusiness,
      color: "text-indigo-400",
      background: "bg-indigo-500/10",
    },
    {
      id: "current-roles",
      label: "Current Roles",
      value: currentRoles,
      icon: CircleDot,
      color: "text-emerald-400",
      background: "bg-emerald-500/10",
    },
    {
      id: "experience-domains",
      label: "Experience Domains",
      value: totalDomains,
      icon: Layers,
      color: "text-violet-400",
      background: "bg-violet-500/10",
    },
  ];

  return (
    <SectionContainer
      id="experience"
      className="relative border-t border-zinc-800/60 bg-zinc-900/20 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}

        <SectionHeading
          number="04"
          label="Professional Experience"
          title="My professional journey."
          description="Bringing together technical research, meaningful leadership, and professional development through hands-on experience."
        />

        {/* Experience overview */}

        <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-3">

          {statistics.map((statistic) => {
            const StatisticIcon = statistic.icon;

            return (
              <BentoCard key={statistic.id}>

                <div className="flex items-center gap-4">

                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${statistic.background}`}
                  >
                    <StatisticIcon
                      aria-hidden="true"
                      className={`h-6 w-6 ${statistic.color}`}
                    />
                  </div>

                  <div className="min-w-0">

                    <p className="font-mono text-3xl font-bold tracking-tight text-white">
                      {String(statistic.value).padStart(2, "0")}
                    </p>

                    <p className="mt-1 text-sm text-zinc-400">
                      {statistic.label}
                    </p>

                  </div>

                </div>

              </BentoCard>
            );
          })}

        </div>

        {/* Professional experience timeline */}

        <ExperienceTimeline
          experiences={experiences}
        />

        {/* Leadership and professional impact */}
        <ProfessionalImpact />

        {/* Professional philosophy */}

        <div className="mt-12 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8">

          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-indigo-400">
            Professional Philosophy
          </p>

          <p className="max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            I believe meaningful engineering extends beyond writing
            code. It involves understanding complex problems,
            collaborating with others, continuously learning, and
            developing solutions that create value for people.
          </p>

        </div>

      </div>
    </SectionContainer>
  );
}
