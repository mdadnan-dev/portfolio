
export type ExperienceCategory =
  | "research"
  | "software-engineering"
  | "leadership"
  | "professional";

export type EmploymentType =
  | "part-time"
  | "full-time"
  | "internship"
  | "assistantship"
  | "volunteer";

export type Experience = {
  id: string;
  role: string;
  organization: string;
  department?: string;
  location: string;
  category: ExperienceCategory;
  employmentType?: EmploymentType;
  startDate: string;
  endDate: string | null;
  description: string;
  responsibilities: string[];
  contributions: string[];
  skills: string[];
  featured: boolean;
};

export const experiences: Experience[] = [
  {
    id: "international-peer-advisor",

    role: "International Peer Advisor",

    organization: "DePaul University",

    department: "Global DePaul — Mentorship Network",

    location: "Chicago, Illinois, United States",

    category: "leadership",

    startDate: "June 2026",

    endDate: null,

    description:
      "Supporting international students in their transition to university life through mentorship, student engagement, and program coordination.",

    responsibilities: [
      "Coordinate activities within the Mentorship Network.",
      "Facilitate mentor and mentee matching.",
      "Support mentor onboarding and training.",
      "Conduct individual check-in sessions with mentors.",
      "Communicate program updates and engagement opportunities.",
      "Assist international students in navigating university resources.",
    ],

    contributions: [
      "Supported meaningful connections between mentors and mentees.",
      "Coordinated mentorship program communications and activities.",
      "Contributed to an inclusive and supportive international student community.",
      "Facilitated student engagement through mentorship initiatives.",
    ],

    skills: [
      "Leadership",
      "Program Coordination",
      "Communication",
      "Mentorship",
      "Problem Solving",
      "Team Collaboration",
      "Cross-Cultural Communication",
      "Student Engagement",
    ],

    featured: true,
  },

  {
    id: "graduate-research-assistant",

    role: "Graduate Research Assistant",

    organization: "DePaul University",

    department: "Graduate Research Assistantship Program",

    location: "Chicago, Illinois, United States",

    category: "research",

    employmentType: "assistantship",

    startDate: "January 2026",

    endDate: "June 2026",

    description:
      "Contributed to academic research involving database systems, with a focus on data privacy and privacy-preserving data deletion using PostgreSQL and SQL.",

    responsibilities: [
      "Investigated database-related data privacy challenges.",
      "Explored approaches to privacy-preserving data deletion.",
      "Worked with PostgreSQL and SQL in a research environment.",
      "Examined data retention and deletion challenges associated with database backups.",
      "Explored database privacy considerations related to GDPR and CCPA.",
    ],

    contributions: [
      "Contributed to academic research in database systems and data privacy.",
      "Applied PostgreSQL and SQL within a research context.",
      "Developed practical knowledge of database privacy and data deletion challenges.",
    ],

    skills: [
      "PostgreSQL",
      "SQL",
      "Database Systems",
      "Data Privacy",
      "Data Retention",
      "GDPR",
      "CCPA",
      "Technical Research",
      "Analytical Thinking",
    ],

    featured: true,
  },
];
