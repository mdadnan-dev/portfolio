
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { structuredData } from "@/data/structuredData";

/* =========================================
   Font Configuration
   ========================================= */

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

/* =========================================
   Website Configuration
   ========================================= */

const siteUrl = "https://mdadnan-dev.github.io/portfolio/";

const siteName = "Adnan Yunus Mohammed";

const siteTitle =
  "Adnan Yunus Mohammed | Software Engineering, AI & Cloud";

const siteDescription =
  "Computer Science graduate student at DePaul University focused on software engineering, artificial intelligence, machine learning, and cloud systems. Explore my projects, research, technical skills, and professional experience.";

/* =========================================
   SEO Metadata
   ========================================= */

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: siteTitle,
    template: "%s | Adnan Yunus Mohammed",
  },

  description: siteDescription,

  applicationName: "Adnan Yunus Mohammed Portfolio",

  authors: [
    {
      name: siteName,
      url: siteUrl,
    },
  ],

  creator: siteName,

  publisher: siteName,

  keywords: [
    "Adnan Yunus Mohammed",
    "Adnan Developer Portfolio",
    "Software Engineering",
    "Software Engineer",
    "Backend Development",
    "Artificial Intelligence",
    "Machine Learning",
    "Cloud Computing",
    "Cloud Systems",
    "Distributed Systems",
    "Kubernetes",
    "Docker",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "TypeScript",
    "Next.js",
    "Computer Science",
    "DePaul University",
    "Computer Science Graduate Student",
    "Engineering Portfolio",
    "Developer Portfolio",
    "Chicago",
  ],

  /* Canonical URL */

  alternates: {
    canonical: siteUrl,
  },

  /* Open Graph Metadata */

  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Adnan Yunus Mohammed | Engineering Portfolio",
    type: "website",
    locale: "en_US",
  },

  /* Twitter / X Metadata */

  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
  },

  /* Search Engine Indexing */

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  /* Website Classification */

  category: "technology",
};

/* =========================================
   Root Layout
   ========================================= */


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {/* Structured Data for Search Engines */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />

        <Navbar />

        {children}

        <Footer />
      </body>
    </html>
  );
}
