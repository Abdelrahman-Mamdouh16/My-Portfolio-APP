import React from "react";
import ImageTrail from "@/src/components/ImageTrail";
import Hero from "@/src/components/Hero";
import AboutBento from "@/src/components/AboutBento";
import ExperienceTimeline from "@/src/components/ExperienceTimeline";
import StickyProjectsGrid from "@/src/components/StickyProjectsGrid";
import ProjectsSection from "@/src/components/ProjectsSection";
import ContactSection from "@/src/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <ImageTrail />
      <Hero />
      <AboutBento />
      <ExperienceTimeline />
      <StickyProjectsGrid />
      <ProjectsSection />
      <ContactSection />
    </>
  );
}
