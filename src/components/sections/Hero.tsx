
import HeroBackground from "@/components/ui/HeroBackground";

const skills = [
  "Software Engineering",
  "Artificial Intelligence",
  "Machine Learning",
  "Cloud Systems",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-12 pt-28 sm:px-6 sm:pb-16 sm:pt-32"
    >
      <HeroBackground />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-8 xl:gap-16">

        {/* Left Column: Introduction */}
        <div className="min-w-0">

          {/* Availability Status */}
          <div className="animate-fade-up mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2">
            <span className="h-2 w-2 animate-pulse motion-reduce:animate-none rounded-full bg-emerald-400" />
            <span className="text-sm text-emerald-400">
              Available for opportunities
            </span>
          </div>

          {/* Personal Introduction */}
          <p className="animate-fade-up animation-delay-100 mb-4 font-mono text-sm uppercase tracking-widest text-zinc-400">
            Hello, I&apos;m
          </p>

          <h1 className="animate-fade-up animation-delay-200 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl xl:text-6xl">
            Adnan Yunus
            <br />
            Mohammed.
          </h1>

          <h2 className="animate-fade-up animation-delay-300 mt-5 bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-2xl font-semibold tracking-tight text-transparent sm:text-3xl">
            Building intelligent, scalable systems.
          </h2>

          {/* Professional Summary */}
          <p className="animate-fade-up animation-delay-400 mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Computer Science graduate student at DePaul University,
            passionate about building reliable software, intelligent
            applications, and scalable cloud infrastructure.
          </p>

          {/* Technical Focus Areas */}
          <div className="animate-fade-up animation-delay-500 mt-8 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-zinc-800 bg-zinc-900/60 px-4 py-2 text-xs text-zinc-300"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Call-to-Action Buttons */}
          <div className="animate-fade-up animation-delay-600 mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="interactive-button inline-flex w-full min-[380px]:w-auto items-center justify-center gap-2 rounded-xl bg-indigo-500 px-6 py-3.5 text-sm font-semibold text-white hover:bg-indigo-600"
            >
              Explore My Work
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href="https://github.com/mdadnan-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-button inline-flex w-full min-[380px]:w-auto items-center justify-center gap-2 rounded-xl border border-zinc-700 px-6 py-3.5 text-sm font-semibold text-zinc-300 hover:border-indigo-400 hover:text-white"
            >
              GitHub
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          {/* Location and Education */}
          <div className="animate-fade-up animation-delay-700 mt-10 flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-400">
            <span>Chicago, IL</span>
            <span aria-hidden="true">·</span>
            <span>DePaul University</span>
          </div>
        </div>

        {/* Right Column: Developer Code Card */}
        <div className="animate-slide-in-right animation-delay-300 relative mx-auto w-full min-w-0 max-w-lg">
          <div className="overflow-hidden rounded-2xl border border-indigo-500/20 bg-[#111116]/90 shadow-[0_0_80px_rgba(99,102,241,0.08)] backdrop-blur-xl transition-colors duration-300 hover:border-indigo-500/40">

            {/* Code Editor Header */}
            <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/60 px-5 py-4">
              <div className="flex gap-2" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>

              <span className="font-mono text-xs text-zinc-400">
                developer.ts
              </span>
            </div>

            {/* Developer Profile */}
            <div className="overflow-x-auto p-5 font-mono text-xs leading-8 sm:p-8 sm:text-sm">
              <p>
                <span className="text-violet-400">const </span>
                <span className="text-blue-400">developer </span>
                <span className="text-zinc-300">= {"{"}</span>
              </p>

              <p className="pl-4 text-zinc-300">
                name: <span className="text-emerald-300">&quot;Adnan&quot;</span>,
              </p>

              <p className="pl-4 text-zinc-300">
                role: <span className="text-emerald-300">&quot;CS Graduate Student&quot;</span>,
              </p>

              <p className="pl-4 text-zinc-300">focus: [</p>

              {skills.map((skill) => (
                <p key={skill} className="pl-8 text-emerald-300">
                  &quot;{skill}&quot;,
                </p>
              ))}

              <p className="pl-4 text-zinc-300">],</p>

              <p className="pl-4 text-zinc-300">
                learning: <span className="text-violet-400">true</span>,
              </p>

              <p className="text-zinc-300">{"};"}</p>

              <p className="mt-5 text-zinc-500">
                {"// Always learning. Always building."}
              </p>
            </div>

            {/* Editor Status Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800 px-5 py-3 font-mono text-xs">
              <span className="text-emerald-400">
                ✓ Ready to build
              </span>
              <span className="text-zinc-400">TypeScript</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
