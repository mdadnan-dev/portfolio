
import {
  FileText,
  Eye,
  Download,
  ArrowUpRight,
  CircleCheck,
} from "lucide-react";

import BentoCard from "@/components/ui/BentoCard";

import type { ResumeInformation } from "@/data/contact";

type ResumeCardProps = {
  resume: ResumeInformation;
};

const resumeHighlights = [
  "PDF Document",
  "Professional Experience",
  "Technical Skills",
  "Education",
];

export default function ResumeCard({
  resume,
}: ResumeCardProps) {
  if (!resume.available) {
    return null;
  }

  return (
    <BentoCard className="border-indigo-500/20">

      <article className="space-y-6">

        {/* Resume heading */}

        <div className="flex flex-wrap items-center gap-4">

          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10">

            <FileText
              aria-hidden="true"
              className="h-8 w-8 text-indigo-400"
            />

          </div>

          <div className="min-w-0">

            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-indigo-400">
              Professional Resume
            </p>

            <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              My experience, at a glance.
            </h3>

          </div>

        </div>

        {/* Resume description */}

        <p className="max-w-3xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          Explore my academic background, technical expertise,
          professional experience, and engineering projects
          in a downloadable resume.
        </p>

        {/* Resume highlights */}

        <div className="flex flex-wrap gap-2">

          {resumeHighlights.map((highlight) => (
            <span
              key={highlight}
              className="rounded-lg border border-zinc-800 bg-zinc-800/50 px-3 py-1.5 text-xs font-medium text-zinc-300"
            >
              {highlight}
            </span>
          ))}

        </div>

        {/* Resume actions */}

        <div className="flex flex-col gap-3 border-t border-zinc-800 pt-6 sm:flex-row sm:flex-wrap">

          <a
            href={resume.filePath}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View resume PDF in a new tab"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 motion-reduce:transition-none"
          >

            <Eye
              aria-hidden="true"
              className="h-5 w-5"
            />

            View Resume

            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4"
            />

          </a>

          <a
            href={resume.filePath}
            download={resume.fileName}
            aria-label="Download resume PDF"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-6 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:border-indigo-500/50 hover:bg-zinc-800 hover:text-white motion-reduce:transition-none"
          >

            <Download
              aria-hidden="true"
              className="h-5 w-5"
            />

            Download PDF

          </a>

        </div>

        {/* File availability */}

        <div className="flex items-center gap-2">

          <CircleCheck
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-emerald-400"
          />

          <p className="text-xs text-zinc-400">
            Available in PDF format
          </p>

        </div>

      </article>

    </BentoCard>
  );
}
