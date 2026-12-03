
export type AchievementCategory =
  | "scholarship"
  | "research"
  | "academic"
  | "leadership"
  | "certification"
  | "award";

export type Achievement = {
  id: string;
  title: string;
  organization: string;
  category: AchievementCategory;
  date: string;
  description: string;
  highlights: string[];
  featured: boolean;
  credentialUrl?: string;
};

export const achievements: Achievement[] = [
  {
    id: "alexander-kirstein-endowment",

    title: "Alexander Kirstein Foreign Student Endowment",

    organization: "DePaul University",

    category: "scholarship",

    date: "Fall 2026",

    description:
      "Received scholarship recognition supporting international students pursuing their academic and professional aspirations at DePaul University.",

    highlights: [
      "International Student Scholarship",
      "Academic and Professional Development",
      "Vincentian Values",
    ],

    featured: true,
  },

  {
    id: "graduate-research-assistantship",

    title: "Graduate Research Assistantship",

    organization: "DePaul University",

    category: "research",

    date: "January – June 2026",

    description:
      "Completed a graduate research assistantship involving database systems, data privacy, and privacy-preserving data deletion.",

    highlights: [
      "Graduate Research",
      "PostgreSQL",
      "Database Privacy",
    ],

    featured: false,
  },

  {
    id: "kubernetes-recovery-research",

    title: "SLO-Aware Kubernetes Recovery Research",

    organization: "DePaul University",

    category: "academic",

    date: "Fall 2026",

    description:
      "Completed an academic research project investigating SLO-aware adaptive recovery strategies for Kubernetes microservices operating under dynamic workloads.",

    highlights: [
      "Cloud Computing",
      "Distributed Systems",
      "Experimental Evaluation",
      "Kubernetes",
    ],

    featured: false,
  },
];
