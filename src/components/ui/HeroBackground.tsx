
export default function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Optimized Ambient Lighting */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(
              ellipse 500px 450px at 90% 5%,
              rgba(79, 70, 229, 0.15),
              transparent 100%
            ),
            radial-gradient(
              ellipse 450px 400px at 5% 95%,
              rgba(8, 145, 178, 0.10),
              transparent 100%
            ),
            radial-gradient(
              ellipse 350px 350px at 50% 50%,
              rgba(124, 58, 237, 0.05),
              transparent 100%
            )
          `,
        }}
      />

      {/* Bottom Gradient Fade */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#09090b] to-transparent" />
    </div>
  );
}
