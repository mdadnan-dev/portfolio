
"use client";

import { useState } from "react";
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
  const emailUrl = contactInformation.socialLinks.find(
  (link) => link.id === "email"
)?.url;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-800/60 bg-[#09090b]/80 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6"
      >
        {/* Personal Branding */}
        <a
          href="#home"
          onClick={() => setIsMenuOpen(false)}
          className="group flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 font-bold text-indigo-400 transition-colors group-hover:bg-indigo-500/20">
            AY
          </div>

          <span className="text-lg font-semibold tracking-tight text-white">
            adnan<span className="text-indigo-400">.dev</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
            {navigationLinks.map((link) => (
            <a key={link.href}
                 href={link.href}
                className="nav-link text-sm font-medium text-zinc-400 transition-colors hover:text-white">
                {link.label}
             </a>
            ))}
        </div>

        {/* Desktop Contact Button */}
        <a
          href={emailUrl}
          className="hidden rounded-lg border border-indigo-500/40 px-5 py-2.5 text-sm font-medium text-indigo-300 transition-colors hover:border-indigo-400 hover:bg-indigo-500/10 md:inline-flex"
        >
          Let&apos;s Talk ↗
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 text-white transition-colors hover:bg-zinc-800 lg:hidden"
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
      <div
        id="mobile-navigation"
        className={`border-t border-zinc-800 bg-[#09090b] lgS:hidden ${
          isMenuOpen ? "block" : "hidden"
        }`}
      >
        <div className="flex flex-col gap-2 px-6 py-5">
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="rounded-lg px-4 py-3 text-sm text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-white"
            >
              {link.label}
            </a>
          ))}

          <a
            href={emailUrl}
            onClick={() => setIsMenuOpen(false)}
            className="mt-2 rounded-lg border border-indigo-500/40 px-4 py-3 text-center text-sm font-medium text-indigo-300"
          >
            Let&apos;s Talk ↗
          </a>
        </div>
      </div>
    </header>
  );
}
