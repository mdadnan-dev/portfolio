
export type ProjectCategory =
  | "research"
  | "software-engineering"
  | "ai-ml";

export type ProjectStatus =
  | "completed"
  | "in-development"
  | "learning";

export type ProjectLink = {
  label: string;
  url: string;
  type: "github" | "demo" | "research";
};

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  description: string;
  problem: string;
  approach: string;
  architecture?: string[];
  technologies: string[];
  highlights: string[];
  outcomes: string[];
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    id: "kubernetes-recovery",

    title: "SLO-Aware Kubernetes Recovery",

    subtitle:
      "Cloud Computing & Distributed Systems Research",

    category: "research",

    status: "completed",

    featured: true,

    description:
      "Investigating SLO-aware adaptive recovery strategies for Kubernetes microservices operating under dynamic workloads.",

    problem:
      "Conventional autoscaling mechanisms may struggle to maintain service-level objectives during sudden workload changes and system recovery.",

    approach:
      "Developed a Kubernetes-based microservices environment and evaluated recovery strategies using controlled workload experiments, latency measurements, and service-level objectives.",

    architecture: [
      "Workload Generator",
      "FastAPI Ingestion Service",
      "Processing Microservices",
      "Latency & SLO Monitoring",
      "Adaptive Recovery Control",
    ],

    technologies: [
      "Python",
      "FastAPI",
      "Docker",
      "Kubernetes",
      "Distributed Systems",
      "Cloud Computing",
    ],

    highlights: [
      "Cloud-native microservices architecture",
      "Dynamic workload generation",
      "SLO-aware recovery strategies",
      "Horizontal Pod Autoscaling",
      "Controlled experimental evaluation",
      "Latency and recovery analysis",
    ],

    outcomes: [
      "Developed an experimental Kubernetes environment.",
      "Compared alternative recovery strategies.",
      "Analyzed service-level objective violations.",
      "Documented findings in an academic research report.",
    ],

    links: [],
  },

  {
    id: "teamflow",

    title: "TeamFlow",

    subtitle:
      "Backend Software Engineering Project",

    category: "software-engineering",

    status: "in-development",

    featured: false,

    description:
      "A backend application focused on structured API development, maintainable software architecture, automated testing, and containerized infrastructure.",

    problem:
      "Backend applications require reliable APIs, organized architecture, consistent development environments, and effective testing practices.",

    approach:
      "Building the application incrementally using FastAPI, typed data models, automated tests, environment-based configuration, and containerized infrastructure.",

    architecture: [
      "API Client",
      "FastAPI Application",
      "API Endpoints",
      "HTTP Response",
    ],

    technologies: [
      "Python",
      "FastAPI",
      "Pydantic",
      "Docker",
      "Pytest",
      "HTTPX",
      "Git",
    ],

    highlights: [
      "REST API development",
      "Application health-check endpoints",
      "Automated API testing",
      "Interactive API documentation",
      "Environment-based configuration",
      "Docker Compose configuration",
    ],

    outcomes: [
      "Established the backend application foundation.",
      "Implemented initial API endpoints.",
      "Created automated tests for core endpoints.",
      "Established Git-based version control.",
    ],

    links: [
      {
        label: "Source Code",
        url: "https://github.com/mdadnan-dev/TeamFlow",
        type: "github",
      },
    ],
  },

  {
    id: "predictive-maintenance",

    title: "Predictive Maintenance System",

    subtitle:
      "Applied Machine Learning Project",

    category: "ai-ml",

    status: "learning",

    featured: false,

    description:
        "An ongoing applied machine learning project exploring how statistical analysis and predictive models can support equipment failure prediction and preventive maintenance.",

    problem:
      "Unexpected equipment failures can result in operational downtime, increased maintenance costs, and reduced productivity.",

    approach:
      "Developing the mathematical, statistical, and machine learning foundations required to design and evaluate a predictive maintenance solution.",

    technologies: [
      "Python",
      "Machine Learning",
      "Statistics",
    ],

    highlights: [
      "Machine learning fundamentals",
      "Mathematical and statistical foundations",
      "Predictive maintenance problem formulation",
    ],

    outcomes: [
      "Project learning and development in progress.",
    ],

    links: [],
  },
];
