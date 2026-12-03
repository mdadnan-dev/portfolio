
export type ImpactCategory =
  | "research"
  | "leadership"
  | "problem-solving"
  | "communication";

export type ProfessionalImpact = {
  id: string;
  title: string;
  category: ImpactCategory;
  description: string;
  skills: string[];
};

export const professionalImpacts: ProfessionalImpact[] = [
  {
    id: "technical-research",
    title: "Technical Research",
    category: "research",
    description:
      "Investigating database privacy and complex engineering problems through structured research, technical analysis, and continuous learning.",
    skills: [
      "Research",
      "SQL",
      "Technical Analysis",
    ],
  },
  {
    id: "leadership-mentorship",
    title: "Leadership & Mentorship",
    category: "leadership",
    description:
      "Supporting international students, coordinating mentorship activities, and contributing to an inclusive university community.",
    skills: [
      "Leadership",
      "Mentorship",
      "Program Coordination",
    ],
  },
  {
    id: "analytical-problem-solving",
    title: "Analytical Problem Solving",
    category: "problem-solving",
    description:
      "Breaking down complex technical and organizational problems into manageable steps and exploring practical, evidence-based solutions.",
    skills: [
      "Critical Thinking",
      "Problem Solving",
      "Decision Making",
    ],
  },
  {
    id: "communication-collaboration",
    title: "Communication & Collaboration",
    category: "communication",
    description:
      "Communicating effectively across diverse backgrounds, supporting collaborative environments, and sharing technical and professional knowledge.",
    skills: [
      "Communication",
      "Teamwork",
      "Cross-Cultural Collaboration",
    ],
  },
];
