"use client";

import React from "react";
import dynamic from "next/dynamic";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import HeroSection from "@/components/sections/hero";

const AnimatedBackground = dynamic(
  () => import("@/components/animated-background"),
  { ssr: false }
);
const SkillsSection = dynamic(() => import("@/components/sections/skills"), {
  ssr: false,
});
const ExperienceSection = dynamic(
  () => import("@/components/sections/experience"),
  { ssr: false }
);
const ProjectsSection = dynamic(
  () => import("@/components/sections/projects"),
  { ssr: false }
);
const ContactSection = dynamic(() => import("@/components/sections/contact"), {
  ssr: false,
});

function MainPage() {
  return (
    <SmoothScroll>
      <AnimatedBackground />
      <main
        className={cn(
          "bg-slate-100 dark:bg-transparent canvas-overlay-mode"
        )}
      >
        <HeroSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </SmoothScroll>
  );
}

export default MainPage;
