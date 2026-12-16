import { Sidebar } from "@/widgets/sidebar/server";
import { Footer } from "@/widgets/footer";
import { AboutSection } from "@/features/about/server";
import { ExperienceSection } from "@/features/experience/server";
import { ProjectsSection } from "@/features/projects/server";
import { SkillsSection } from "@/features/skills/server";
import { ContactSection } from "@/features/contact/server";

/**
 * The one-page home view. Composition only — every section owns its own
 * markup in src/features, and all copy lives in src/shared/data.
 */
export function HomeView() {
  return (
    <div className="mx-auto min-h-screen max-w-6xl px-6 py-12 sm:px-10 lg:px-16 lg:py-0">
      <a
        href="#about"
        className="sr-only rounded bg-amber-300 px-4 py-2 font-semibold text-slate-900 focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50"
      >
        Skip to content
      </a>
      <div className="lg:flex lg:justify-between lg:gap-12">
        <Sidebar />
        <main className="pt-16 lg:w-[54%] lg:py-24">
          <div className="space-y-24">
            <AboutSection />
            <ExperienceSection />
            <ProjectsSection />
            <SkillsSection />
            <ContactSection />
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}
