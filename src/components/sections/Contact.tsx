
import {
  MapPin,
  CircleDot,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";
import BentoCard from "@/components/ui/BentoCard";
import ContactCard from "@/components/ui/ContactCard";
import { contactInformation } from "@/data/contact";

export default function Contact() {
    const {
      location,
      availableForWork,
      availabilityMessage,
      professionalInterests,
      description,
      socialLinks,
  } = contactInformation;

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-zinc-800/60 bg-zinc-900/20 px-4 py-20 sm:px-6 sm:py-28"
    >

      {/* Decorative background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-indigo-500/5 blur-3xl" />

        <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}

        <SectionHeading
          number="06"
          label="Get in Touch"
          title="Let's build something meaningful."
          description="Great opportunities begin with a conversation. Feel free to reach out and connect with me."
        />

        {/* Contact introduction */}

        <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-2">

          <BentoCard className="h-full">

            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10">
              <Sparkles
                aria-hidden="true"
                className="h-6 w-6 text-indigo-400"
              />
            </div>

            <h3 className="text-xl font-semibold text-white">
              Open to meaningful opportunities
            </h3>

            <p className="mt-4 leading-relaxed text-zinc-400">
              {description}
            </p>

            <div className="mt-6">

              {availableForWork ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-400">

                  <span
                    aria-hidden="true"
                    className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 motion-reduce:animate-none"
                  />

                  {availabilityMessage}

                </span>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-800/50 px-3 py-2 text-xs font-medium text-zinc-400">

                  <CircleDot
                    aria-hidden="true"
                    className="h-3.5 w-3.5"
                  />

                  Currently focused on existing commitments

                </span>
              )}

            </div>

          </BentoCard>

          {/* Location and interests */}

          <BentoCard className="h-full">

            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10">
              <MapPin
                aria-hidden="true"
                className="h-6 w-6 text-cyan-400"
              />
            </div>

            <h3 className="text-xl font-semibold text-white">
              Based in Chicago
            </h3>

            <p className="mt-2 text-sm text-zinc-400">
              {location}
            </p>

            <h4 className="mb-3 mt-6 text-sm font-semibold text-white">
              Professional Interests
            </h4>

            <div className="flex flex-wrap gap-2">

              {professionalInterests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-lg border border-zinc-800 bg-zinc-800/50 px-3 py-1.5 text-xs font-medium text-zinc-300"
                >
                  {interest}
                </span>
              ))}

            </div>

          </BentoCard>

        </div>

        {/* Professional contact channels */}

        <div className="mb-6">

          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-indigo-400">
            Professional Connections
          </p>

          <h3 className="text-2xl font-semibold tracking-tight text-white">
            Find me online.
          </h3>

        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

          {socialLinks.map((link) => (
            <ContactCard
              key={link.id}
              link={link}
            />
          ))}

        </div>

        {/* Closing message */}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8">

          <div>

            <p className="font-semibold text-white">
              Have an interesting opportunity?
            </p>

            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              I&apos;m always interested in meaningful conversations,
              new challenges, and collaborative engineering projects.
            </p>

          </div>

          <ArrowUpRight
            aria-hidden="true"
            className="h-6 w-6 text-indigo-400"
          />

        </div>

      </div>

    </section>
  );
}
