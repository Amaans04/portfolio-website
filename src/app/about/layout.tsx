import type { Metadata } from "next";
import { config } from "@/data/config";

export const metadata: Metadata = {
  title: "About Amaan Saify",
  description:
    "About Amaan Saify (Amaan) — full-stack developer, Alliance University CS student, and Google Developer Groups Development Lead. Learn about my background, skills, and experience.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Amaan Saify | Full-Stack Developer",
    description:
      "Get to know Amaan Saify — full-stack developer building scalable web apps, AI systems, and client websites.",
    url: `${config.site}/about`,
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
