
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Adnan Yunus Mohammed | Engineering Portfolio",
    template: "%s | Adnan Yunus Mohammed",
  },

  description:
    "Explore the engineering portfolio of Adnan Yunus Mohammed, a Computer Science graduate student focused on software engineering, artificial intelligence, machine learning, and cloud systems.",

  applicationName: "Adnan Yunus Mohammed Portfolio",

  authors: [
    {
      name: "Adnan Yunus Mohammed",
    },
  ],

  creator: "Adnan Yunus Mohammed",

  keywords: [
    "Adnan Yunus Mohammed",
    "Software Engineering",
    "Artificial Intelligence",
    "Machine Learning",
    "Cloud Computing",
    "Kubernetes",
    "Distributed Systems",
    "Computer Science",
    "DePaul University",
    "Developer Portfolio",
  ],

  openGraph: {
    title: "Adnan Yunus Mohammed | Engineering Portfolio",
    description:
      "Explore my software engineering projects, AI experiments, and cloud systems research.",
    type: "website",
    locale: "en_US",
    siteName: "Adnan Yunus Mohammed",
  },

  twitter: {
    card: "summary",
    title: "Adnan Yunus Mohammed | Engineering Portfolio",
    description:
      "Software engineering, artificial intelligence, and cloud systems.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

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
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
