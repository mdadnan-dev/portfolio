
export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090b] text-white flex items-center justify-center px-6">
      <section className="max-w-4xl w-full">

        <div className="flex items-center gap-2 mb-8">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm text-emerald-400">
            Available for opportunities
          </span>
        </div>

        <p className="text-zinc-400 text-sm tracking-widest uppercase mb-4">
          Hello, I&apos;m Adnan Yunus Mohammed
        </p>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
          I build software.
          <br />
          <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            I engineer solutions.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-zinc-400 leading-relaxed">
          Computer Science graduate student exploring the intersection
          of software engineering, artificial intelligence and cloud
          infrastructure.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          {["Software Engineering", "Artificial Intelligence", "Cloud Systems"].map(
            (skill) => (
              <span
                key={skill}
                className="rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-zinc-300"
              >
                {skill}
              </span>
            )
          )}
        </div>

        <p className="mt-16 font-mono text-xs text-zinc-500">
          ENGINEERING PORTFOLIO / UNDER DEVELOPMENT
        </p>

      </section>
    </main>
  );
}
