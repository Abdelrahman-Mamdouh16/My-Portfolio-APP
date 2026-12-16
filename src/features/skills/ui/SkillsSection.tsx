import { skillGroups } from "@/shared/data";
import { Reveal, SectionHeading, Tag } from "@/shared/ui";

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-24">
      <SectionHeading id="skills">Skills</SectionHeading>
      <div className="grid gap-8 sm:grid-cols-2">
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={index * 0.05}>
            <h3 className="mb-3 font-semibold text-slate-100">{group.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
