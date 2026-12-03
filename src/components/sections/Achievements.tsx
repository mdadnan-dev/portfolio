
import { Trophy } from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";
import AchievementCard from "@/components/ui/AchievementCard";

import { achievements } from "@/data/achievements";
import SectionContainer from "@/components/ui/SectionContainer";


export default function Achievements() {
  return (
    <SectionContainer
      id="achievements"
      className="relative border-t border-zinc-800/60 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}

        <SectionHeading
          number="05"
          label="Achievements & Recognition"
          title="Milestones that matter."
          description="Recognizing academic accomplishments, research milestones, and meaningful steps in my professional development."
        />

        {/* Achievement overview */}

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-5">

          <div className="flex items-center gap-4">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10">

              <Trophy
                aria-hidden="true"
                className="h-5 w-5 text-amber-400"
              />

            </div>

            <div>

              <p className="font-semibold text-white">
                Selected Accomplishments
              </p>

              <p className="mt-1 text-sm text-zinc-400">
                Academic and professional milestones
              </p>

            </div>

          </div>

          <span className="rounded-lg border border-zinc-800 bg-zinc-950/50 px-4 py-2 font-mono text-sm text-zinc-300">

            {String(achievements.length).padStart(2, "0")} Milestones

          </span>

        </div>

        {/* Achievement cards */}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">

          {achievements.map((achievement) => (
            <AchievementCard
              key={achievement.id}
              achievement={achievement}
            />
          ))}

        </div>

      </div>
    </SectionContainer>
  );
}
