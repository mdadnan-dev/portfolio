import {
  UserRound,
  GraduationCap,
  MapPin,
  FlaskConical,
  Terminal,
  Code2,
  CalendarDays,
} from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";
import BentoCard from "@/components/ui/BentoCard";
import SectionContainer from "@/components/ui/SectionContainer";

const interests = [
  "Software Engineering",
  "Artificial Intelligence",
  "Machine Learning",
  "Cloud Computing",
  "Distributed Systems",
  "Backend Development",
];

const coursework = [
  "Distributed Systems",
  "Cloud Networking Technologies",
  "AI-Driven Software Development",
  "Object-Oriented Software Development",
  "Data Science",
  "Computer Systems",
];

export default function About() {
  return (
    <SectionContainer   id="about"
      className="relative border-t border-zinc-800/60 bg-zinc-900/20 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <SectionHeading
          number="01"
          label="About Me"
          title="Beyond the code."
          description="Driven by curiosity. Focused on engineering. Committed to continuous learning."
        />

        {/* Responsive Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">

          {/* Personal Introduction */}
          <BentoCard className="md:col-span-2">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10">
              <UserRound
                aria-hidden="true"
                className="h-6 w-6 text-indigo-400"
              />
            </div>

            <h3 className="mb-4 text-xl font-semibold text-white">
              Who I Am
            </h3>

            <div className="space-y-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              <p>
                I&apos;m a Computer Science graduate student at
                DePaul University with a passion for building
                reliable software, intelligent applications,
                and scalable systems.
              </p>

              <p>
                I enjoy understanding how systems work,
                solving complex problems, and turning
                technical concepts into practical solutions.
                My interests span software engineering,
                artificial intelligence, machine learning,
                and cloud computing.
              </p>

              <p>
                Beyond technology, my experience as an
                International Peer Advisor has strengthened
                my leadership, communication, and
                collaboration skills.
              </p>
            </div>
          </BentoCard>

          {/* Education */}

            <BentoCard>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10">
                    <GraduationCap aria-hidden="true"  className="h-6 w-6 text-indigo-400"/>
                </div>

            {/* Academic Status */}
                <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1.5">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400"/>

                    <span className="font-mono text-xs text-emerald-400"> In progress  </span>
                </div>
            </div>

              <h3 className="mb-4 text-xl font-semibold text-white">
                Education
              </h3>

              {/* Degree */}
              <p className="text-lg font-semibold leading-relaxed text-zinc-200">
                Master of Science in Computer Science
              </p>

              {/* University */}
              <p className="mt-2 text-sm font-medium text-indigo-300">
                DePaul University
              </p>

              {/* Location */}
              <div className="mt-4 flex items-center gap-2 text-sm text-zinc-400">
                <MapPin
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0"
                />
                <span>Chicago, Illinois</span>
              </div>

          {/* Academic Timeline */}
            <div className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-zinc-400">
                <CalendarDays aria-hidden="true" className="h-4 w-4 shrink-0"/>
                <span> September 2025 – June 2027 (Expected) </span>
            </div>

          {/* Relevant Coursework */}
          <div className="mt-6 border-t border-zinc-800 pt-5">
            <p className="mb-3 font-mono text-xs uppercase tracking-wider text-zinc-400"> Relevant Coursework </p>

            <div className="flex flex-wrap gap-2">
              {coursework.map((course) => (
                <span
                  key={course}
                  className="rounded-md border border-zinc-800 bg-zinc-950/50 px-2.5 py-1.5 text-xs leading-relaxed text-zinc-300 transition-colors duration-300 hover:border-indigo-500/30 hover:text-indigo-300"
     >
                  {course}
                </span>
              ))}
                </div>
            </div>
         </BentoCard>


          {/* Location */}
          <BentoCard>
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10">
              <MapPin
                aria-hidden="true"
                className="h-6 w-6 text-cyan-400"
              />
            </div>

            <h3 className="mb-3 text-xl font-semibold text-white">
              Based in
            </h3>

            <p className="text-lg font-semibold text-zinc-200">
              Chicago, Illinois
            </p>

            <p className="mt-2 text-sm text-zinc-400">
              United States
            </p>
          </BentoCard>

          {/* Research Interests */}
          <BentoCard>
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10">
              <FlaskConical
                aria-hidden="true"
                className="h-6 w-6 text-violet-400"
              />
            </div>

            <h3 className="mb-3 text-xl font-semibold text-white">
              Research
            </h3>

            <p className="text-sm leading-relaxed text-zinc-400">
              Exploring SLO-aware adaptive recovery for
              Kubernetes microservices, cloud infrastructure,
              and distributed systems.
            </p>
          </BentoCard>

          {/* Current Development */}
          <BentoCard>
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10">
              <Terminal
                aria-hidden="true"
                className="h-6 w-6 text-emerald-400"
              />
            </div>

            <h3 className="mb-3 text-xl font-semibold text-white">
              Currently Building
            </h3>

            <p className="text-sm leading-relaxed text-zinc-400">
              Developing backend applications, exploring
              machine learning solutions, and experimenting
              with cloud-native technologies.
            </p>

            <div className="mt-5 flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 motion-reduce:animate-none"
              />

              <span className="font-mono text-xs text-emerald-400">
                Learning &amp; Building
              </span>
            </div>
          </BentoCard>

          {/* Engineering Interests */}
          <BentoCard className="md:col-span-2 lg:col-span-3">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10">
                <Code2
                  aria-hidden="true"
                  className="h-5 w-5 text-indigo-400"
                />
              </div>

              <h3 className="text-xl font-semibold text-white">
                Engineering Interests
              </h3>
            </div>

            <div className="flex flex-wrap gap-3">
              {interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-indigo-500/20 bg-indigo-500/5 px-4 py-2 text-xs text-indigo-300 transition-colors duration-300 hover:border-indigo-500/40 hover:bg-indigo-500/10 sm:text-sm"
                >
                  {interest}
                </span>
              ))}
            </div>
          </BentoCard>

        </div>
      </div>
    </SectionContainer>
  );
}
