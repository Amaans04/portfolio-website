import type { Metadata } from "next";
import { config } from "@/data/config";

export const metadata: Metadata = {
  title: "Contact Amaan Saify",
  description:
    "Contact Amaan Saify for freelance work, collaborations, or full-stack / AI project inquiries. Email amaansaify64@gmail.com.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Amaan Saify",
    description:
      "Get in touch with Amaan Saify for web development and AI project collaborations.",
    url: `${config.site}/contact`,
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
