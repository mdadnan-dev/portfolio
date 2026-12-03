
import {
  ArrowUp,
  Code2,
} from "lucide-react";

import { contactInformation } from "@/data/contact";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
];

const technologies = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "React",
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-zinc-800/60 bg-zinc-950/60 px-4 pb-8 pt-16 sm:px-6">

      <div className="mx-auto max-w-7xl">

        {/* Main Footer Content */}

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">

          {/* Personal Branding */}

          <div>

            <a
              href="#home"
              aria-label="Return to homepage"
              className="inline-flex items-center gap-3 rounded-lg"
            >

              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 font-mono text-sm font-bold text-indigo-400">
                AY
              </span>

              <span className="text-lg font-bold tracking-tight text-white">
                adnan<span className="text-indigo-400">.dev</span>
              </span>

            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-400">
              Building reliable software, intelligent applications,
              and scalable systems through continuous learning
              and meaningful engineering.
            </p>

            <p className="mt-4 font-mono text-xs text-zinc-400">
              Always learning. Always building.
            </p>

          </div>

          {/* Quick Navigation */}

          <div>

            <h2 className="mb-5 font-mono text-xs font-medium uppercase tracking-widest text-indigo-400">
              Quick Navigation
            </h2>

            <nav aria-label="Footer navigation">

              <ul className="space-y-3">

                {navigationLinks.map((link) => (
                  <li key={link.href}>

                    <a
                      href={link.href}
                      className="inline-flex min-h-8 items-center rounded-md text-sm text-zinc-400 transition-colors hover:text-indigo-300 motion-reduce:transition-none"
                    >
                      {link.label}
                    </a>

                  </li>
                ))}

              </ul>

            </nav>

          </div>

          {/* Technology Stack */}

          <div>

            <h2 className="mb-5 font-mono text-xs font-medium uppercase tracking-widest text-indigo-400">
              Built With
            </h2>

            <ul className="space-y-4">

              {technologies.map((technology) => (
                <li
                  key={technology}
                  className="flex items-center gap-3 text-sm text-zinc-400"
                >

                  <Code2
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-indigo-400"
                  />

                  {technology}

                </li>
              ))}

            </ul>

          </div>

        </div>

        {/* Footer Bottom */}

        <div className="mt-12 flex flex-col gap-6 border-t border-zinc-800/60 pt-8 sm:flex-row sm:items-center sm:justify-between">

          <div className="space-y-2">

            <p className="text-sm text-zinc-400">
              &copy; {currentYear} {contactInformation.fullName}.
              All rights reserved.
            </p>

            <p className="font-mono text-xs text-zinc-400">
              Designed &amp; engineered with attention to detail.
            </p>

          </div>

          {/* Back to Top */}

          <a
            href="#home"
            aria-label="Scroll back to the top of the page"
            className="interactive-button inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-indigo-500/40 hover:text-indigo-300 sm:w-auto motion-reduce:transition-none"
          >

            Back to top

            <ArrowUp
              aria-hidden="true"
              className="h-4 w-4"
            />

          </a>

        </div>

      </div>

    </footer>
  );
}
