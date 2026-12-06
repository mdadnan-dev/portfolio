
import { contactInformation } from "@/data/contact";

const siteUrl = "https://mdadnan-dev.github.io/portfolio/";

const personId = `${siteUrl}#person`;
const websiteId = `${siteUrl}#website`;
const profilePageId = `${siteUrl}#profile`;

const socialProfiles = contactInformation.socialLinks
  .filter(
    (link) =>
      link.id === "github" || link.id === "linkedin"
  )
  .map((link) => link.url);

export const structuredData = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "Person",
      "@id": personId,

      name: contactInformation.fullName,
      url: siteUrl,

      description:
        "Computer Science graduate student at DePaul University focused on software engineering, artificial intelligence, machine learning, and cloud systems.",

      sameAs: socialProfiles,

      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "DePaul University",
        url: "https://www.depaul.edu/",
      },

      knowsAbout: [
        "Software Engineering",
        "Artificial Intelligence",
        "Machine Learning",
        "Cloud Computing",
        "Distributed Systems",
        "Backend Development",
        "Python",
        "TypeScript",
        "FastAPI",
        "PostgreSQL",
        "Docker",
        "Kubernetes",
        "Next.js",
      ],
    },

    {
      "@type": "WebSite",
      "@id": websiteId,

      url: siteUrl,
      name: "Adnan Yunus Mohammed | Engineering Portfolio",

      description:
        "Personal engineering portfolio showcasing software projects, academic research, technical skills, and professional experience.",

      inLanguage: "en-US",

      publisher: {
        "@id": personId,
      },
    },

    {
      "@type": "ProfilePage",
      "@id": profilePageId,

      url: siteUrl,
      name: "Adnan Yunus Mohammed | Professional Profile",

      inLanguage: "en-US",

      isPartOf: {
        "@id": websiteId,
      },

      mainEntity: {
        "@id": personId,
      },
    },
  ],
};
