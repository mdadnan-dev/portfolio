
import {
  GitBranch,
  BriefcaseBusiness,
  Mail,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

import BentoCard from "@/components/ui/BentoCard";

import type {
  SocialLink,
  SocialPlatform,
} from "@/data/contact";

type ContactCardProps = {
  link: SocialLink;
};

type PlatformStyle = {
  icon: LucideIcon;
  textColor: string;
  backgroundColor: string;
  actionLabel: string;
};

const platformStyles: Record<
  SocialPlatform,
  PlatformStyle
> = {
  github: {
    icon: GitBranch,
    textColor: "text-zinc-200",
    backgroundColor: "bg-zinc-800",
    actionLabel: "Explore GitHub",
  },

  linkedin: {
    icon: BriefcaseBusiness,
    textColor: "text-sky-400",
    backgroundColor: "bg-sky-500/10",
    actionLabel: "Connect on LinkedIn",
  },

  email: {
    icon: Mail,
    textColor: "text-indigo-400",
    backgroundColor: "bg-indigo-500/10",
    actionLabel: "Send an Email",
  },
};

export default function ContactCard({
  link,
}: ContactCardProps) {
  const style = platformStyles[link.id];

  const PlatformIcon = style.icon;

  const isAvailable = link.url.trim().length > 0;

  const isExternal = link.id !== "email";

  return (
    <BentoCard className="h-full">
      <article className="space-y-5">

        {/* Platform icon */}

        <div
          className={`flex h-14 w-14 items-center justify-center rounded-xl ${style.backgroundColor}`}
        >
          <PlatformIcon
            aria-hidden="true"
            className={`h-7 w-7 ${style.textColor}`}
          />
        </div>

        {/* Platform information */}

        <div>
          <h3 className="text-xl font-semibold text-white">
            {link.label}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            {link.description}
          </p>
        </div>

        {/* Contact action */}

        {isAvailable ? (
          <a
            href={link.url}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className={`inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium transition-colors hover:text-white ${style.textColor}`}
          >
            {style.actionLabel}

            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4"
            />
          </a>
        ) : (
          <p className="text-sm text-zinc-400">
            Coming soon
          </p>
        )}

      </article>
    </BentoCard>
  );
}
