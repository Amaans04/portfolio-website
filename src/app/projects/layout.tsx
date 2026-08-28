import type { Metadata } from "next";
import { config } from "@/data/config";

export const metadata: Metadata = {
  title: "Projects by Amaan Saify",
  description:
    "Browse projects by Amaan Saify — client websites, full-stack apps, and AI-powered products built with React, Next.js, Python, and more.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects by Amaan Saify",
    description:
      "Selected work from Amaan Saify: scalable web apps, client sites, and AI systems.",
    url: `${config.site}/projects`,
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
