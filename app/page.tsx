import React from "react";
import Hero from "@/src/components/Hero";
import AboutBento from "@/src/components/AboutBento";
import ExperienceTimeline from "@/src/components/ExperienceTimeline";
import StickyProjectsGrid from "@/src/components/StickyProjectsGrid";
import ProjectsSection from "@/src/components/ProjectsSection";
import ContactSection from "@/src/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutBento />
      <ExperienceTimeline />
      <StickyProjectsGrid />
      <ProjectsSection />
      <ContactSection />
    </>
  );
}
