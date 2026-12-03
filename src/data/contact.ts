
export type SocialPlatform =
  | "github"
  | "linkedin"
  | "email";

export type SocialLink = {
  id: SocialPlatform;
  label: string;
  url: string;
  description: string;
};

export type ResumeInformation = {
  fileName: string;
  filePath: string;
  available: boolean;
};

export type ContactInformation = {
  fullName: string;
  brandName: string;
  email: string;
  location: string;
  availableForWork: boolean;
  availabilityMessage: string;
  professionalInterests: string[];
  description: string;
  socialLinks: SocialLink[];
  resume: ResumeInformation;
};

export const contactInformation: ContactInformation = {
  fullName: "Adnan Yunus Mohammed",

  brandName: "adnan.dev",

  email: "amoha230@depaul.edu",

  location: "Chicago, Illinois, United States",

  availableForWork: true,

  availabilityMessage: "Available for opportunities",

  professionalInterests: [
    "Software Engineering",
    "Artificial Intelligence",
    "Machine Learning",
    "Cloud Computing",
    "Backend Development",
    "Distributed Systems",
  ],

  description:
    "I'm interested in building reliable software, intelligent applications, and scalable systems. I'm open to discussing professional opportunities, research collaborations, and meaningful engineering projects.",

  socialLinks: [
    {
      id: "github",
      label: "GitHub",
      url: "https://github.com/mdadnan-dev",
      description:
        "Explore my projects, source code, and engineering journey.",
    },

    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/mohammed-adnan-yunus/",
      description:
        "Connect with me and explore my professional background.",
    },

    {
      id: "email",
      label: "Email",
      url: "mailto:amoha230@depaul.edu",
      description:
        "Get in touch to discuss opportunities and collaborations.",
    },
  ],

  resume: {
    fileName: "Adnan_Yunus_Mohammed_Resume.pdf",
    filePath: "./resume/Adnan_Yunus_Mohammed_Resume.pdf",
    available: true,
  },
};
