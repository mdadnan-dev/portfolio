
export type SkillCategoryId =
  | "languages"
  | "frontend"
  | "backend"
  | "ai-ml"
  | "cloud"
  | "databases"
  | "tools"
  | "testing";

export type SkillCategory = {
  id: SkillCategoryId;
  title: string;
  description: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description:
      "Languages for software development, problem solving, and data processing.",
    skills: [
      "Python",
      "Java",
      "TypeScript",
      "JavaScript",
      "SQL",
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Building responsive, accessible, and modern user interfaces.",
    skills: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "HTML",
      "CSS",
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    description:
      "Developing structured APIs and reliable server-side applications.",
    skills: [
      "FastAPI",
      "REST APIs",
      "Pydantic",
    ],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description:
      "Exploring intelligent systems, data analysis, and local language models.",
    skills: [
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "Ollama",
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    description:
      "Containerization, orchestration, and cloud-native development.",
    skills: [
      "Docker",
      "Kubernetes",
      "Linux",
      "WSL2",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description:
      "Working with relational databases and structured data.",
    skills: [
      "PostgreSQL",
    ],
  },
  {
    id: "tools",
    title: "Developer Tools",
    description:
      "Tools for version control, development, and experimentation.",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter",
    ],
  },
  {
    id: "testing",
    title: "Software Testing",
    description:
      "Improving software reliability and maintaining code quality.",
    skills: [
      "Pytest",
      "HTTPX",
      "ESLint",
    ],
  },
];
