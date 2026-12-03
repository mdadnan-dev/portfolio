
import {
  Award,
  FlaskConical,
  GraduationCap,
  Users,
  BadgeCheck,
  Trophy,
  CalendarDays,
  ExternalLink,
  Star,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import BentoCard from "@/components/ui/BentoCard";

import type {
  Achievement,
  AchievementCategory,
} from "@/data/achievements";

type AchievementCardProps = {
  achievement: Achievement;
};

type CategoryStyle = {
  label: string;
  icon: LucideIcon;
  color: string;
  background: string;
  border: string;
};

const categoryStyles: Record<
  AchievementCategory,
  CategoryStyle
> = {
  scholarship: {
    label: "Scholarship",
    icon: Award,
    color: "text-amber-400",
    background: "bg-amber-500/10",
    border: "border-amber-500/20",
  },

  research: {
    label: "Research",
    icon: FlaskConical,
    color: "text-indigo-400",
    background: "bg-indigo-500/10",
    border: "border-indigo-500/20",
  },

  academic: {
    label: "Academic Research",
    icon: GraduationCap,
    color: "text-cyan-400",
    background: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },

  leadership: {
    label: "Leadership",
    icon: Users,
    color: "text-emerald-400",
    background: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },

  certification: {
    label: "Certification",
    icon: BadgeCheck,
    color: "text-violet-400",
    background: "bg-violet-500/10",
    border: "border-violet-500/20",
  },

  award: {
    label: "Award",
    icon: Trophy,
    color: "text-amber-400",
    background: "bg-amber-500/10",
    border: "border-amber-500/20",
  },
};

export default function AchievementCard({
  achievement,
}: AchievementCardProps) {
  const style = categoryStyles[achievement.category];

  const AchievementIcon = style.icon;

  return (
    <BentoCard
      className={`h-full ${achievement.featured ? "border-amber-500/25" : ""}`}
    >
      <article className="space-y-5">

        {/* Achievement icon and category */}

        <div className="flex flex-wrap items-center justify-between gap-3">

          <div
            className={`flex h-14 w-14 items-center justify-center rounded-xl border ${style.background} ${style.border}`}
          >
            <AchievementIcon
              aria-hidden="true"
              className={`h-7 w-7 ${style.color}`}
            />
          </div>

          {achievement.featured && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-400">

              <Star
                aria-hidden="true"
                className="h-3.5 w-3.5"
              />

              Featured

            </span>
          )}

        </div>

        {/* Category */}

        <p
          className={`font-mono text-xs font-medium uppercase tracking-widest ${style.color}`}
        >
          {style.label}
        </p>

        {/* Achievement information */}

        <div>

          <h3 className="text-xl font-bold leading-snug tracking-tight text-white">
            {achievement.title}
          </h3>

          <p className="mt-2 text-sm font-medium text-zinc-300">
            {achievement.organization}
          </p>

        </div>

        {/* Achievement date */}

        <div className="flex items-center gap-2 text-sm text-zinc-400">

          <CalendarDays
            aria-hidden="true"
            className="h-4 w-4 shrink-0"
          />

          {achievement.date}

        </div>

        {/* Description */}

        <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
          {achievement.description}
        </p>

        {/* Achievement highlights */}

        <div className="flex flex-wrap gap-2 border-t border-zinc-800 pt-5">

          {achievement.highlights.map((highlight) => (
            <span
              key={highlight}
              className="rounded-lg border border-zinc-800 bg-zinc-800/50 px-3 py-1.5 text-xs font-medium text-zinc-300"
            >
              {highlight}
            </span>
          ))}

        </div>

        {/* Optional credential link */}

        {achievement.credentialUrl && (
          <a
            href={achievement.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-white ${style.color}`}
          >
            View Credential

            <ExternalLink
              aria-hidden="true"
              className="h-4 w-4"
            />

          </a>
        )}

      </article>
    </BentoCard>
  );
}
