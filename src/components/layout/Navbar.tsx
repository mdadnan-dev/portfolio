
"use client";

import { useEffect, useState } from "react";
import { contactInformation } from "@/data/contact";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  const emailUrl = contactInformation.socialLinks.find(
    (link) => link.id === "email"
  )?.url;

  /* Automatic Active Section Detection */

  useEffect(() => {
    const sections = navigationLinks
      .map((link) =>
        document.getElementById(link.href.slice(1))
      )
      .filter(
        (section): section is HTMLElement =>
          section !== null
      );

    let animationFrameId: number | null = null;

    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + 120;

      let currentSection = "#home";

      for (const section of sections) {
        const sectionTop =
          section.getBoundingClientRect().top +
          window.scrollY;

        if (scrollPosition >= sectionTop) {
          currentSection = `#${section.id}`;
        }
      }

      /* Handle the Bottom of the Page */

      const isAtBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 10;

      if (isAtBottom && sections.length > 0) {
        currentSection =
          `#${sections[sections.length - 1].id}`;
      }

      setActiveSection(currentSection);
    };

    /* Optimize Scroll Event Handling */

    const handleScroll = () => {
      if (animationFrameId !== null) {
        return;
      }

      animationFrameId = window.requestAnimationFrame(() => {
        updateActiveSection();
        animationFrameId = null;
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);
    window.addEventListener("hashchange", handleScroll);

    handleScroll();

    /* Clean Up Event Listeners */

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("hashchange", handleScroll);

      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-800/60 bg-[#09090b]/80 backdrop-blur-xl">

      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6"
      >

        {/* Personal Branding */}

        <a
          href="#home"
          onClick={() => setIsMenuOpen(false)}
          className="group flex shrink-0 items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 font-bold text-indigo-400 transition-colors group-hover:bg-indigo-500/20">
            AY
          </div>

          <span className="text-lg font-semibold tracking-tight text-white">
            adnan<span className="text-indigo-400">.dev</span>
          </span>
        </a>

        {/* Desktop Navigation */}

        <div className="hidden items-center gap-5 lg:flex xl:gap-8">

          {navigationLinks.map((link) => {
            const isActive = activeSection === link.href;

            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={
                  isActive ? "location" : undefined
                }
                className={`group relative whitespace-nowrap py-2 text-sm font-medium transition-colors duration-200 motion-reduce:transition-none ${
                  isActive
                    ? "text-indigo-400"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {link.label}

                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-1 h-0.5 origin-left rounded-full bg-indigo-400 transition-transform duration-300 motion-reduce:transition-none ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />

              </a>
            );
          })}

        </div>

        {/* Desktop Contact Button */}

        {emailUrl && (
          <a
            href={emailUrl}
            className="hidden shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-indigo-500/40 px-5 py-2.5 text-sm font-medium text-indigo-300 transition-colors hover:border-indigo-400 hover:bg-indigo-500/10 motion-reduce:transition-none lg:inline-flex"
          >
            Let&apos;s Talk

            <span aria-hidden="true">↗</span>
          </a>
        )}

        {/* Mobile Menu Button */}

        <button
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((previous) => !previous)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 text-white transition-colors hover:bg-zinc-800 motion-reduce:transition-none lg:hidden"
        >

          {isMenuOpen ? (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}

        </button>

      </nav>

      {/* Mobile Navigation */}

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-zinc-800 bg-[#09090b] lg:hidden ${
          isMenuOpen ? "block" : "hidden"
        }`}
      >

        <div className="flex flex-col gap-2 px-4 py-5 sm:px-6">

          {navigationLinks.map((link) => {
            const isActive = activeSection === link.href;

            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={
                  isActive ? "location" : undefined
                }
                onClick={() => setIsMenuOpen(false)}
                className={`rounded-lg border-l-2 px-4 py-3 text-sm font-medium transition-colors motion-reduce:transition-none ${
                  isActive
                    ? "border-indigo-400 bg-indigo-500/10 text-indigo-400"
                    : "border-transparent text-zinc-400 hover:bg-zinc-900 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}

          {emailUrl && (
            <a
              href={emailUrl}
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-indigo-500/40 px-4 py-3 text-center text-sm font-medium text-indigo-300 transition-colors hover:border-indigo-400 hover:bg-indigo-500/10 motion-reduce:transition-none"
            >
              Let&apos;s Talk

              <span aria-hidden="true">↗</span>
            </a>
          )}

        </div>

      </nav>

    </header>
  );
}
