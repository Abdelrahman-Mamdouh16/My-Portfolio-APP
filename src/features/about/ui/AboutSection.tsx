import { profile } from "@/shared/data";
import { Reveal, SectionHeading } from "@/shared/ui";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-24">
      <SectionHeading id="about">About</SectionHeading>
      <Reveal>
        <div className="space-y-4 leading-relaxed text-slate-400">
          {profile.about.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>
              {paragraph}
            </p>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
