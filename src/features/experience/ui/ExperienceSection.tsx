import { experience } from "@/shared/data";
import { Reveal, SectionHeading, Tag } from "@/shared/ui";

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-24">
      <SectionHeading id="experience">Experience</SectionHeading>
      <ol className="space-y-4">
        {experience.map((job, index) => (
          <Reveal key={`${job.company}-${job.role}`} delay={index * 0.05}>
            <li className="group grid gap-2 rounded-2xl border border-transparent p-4 transition hover:border-slate-700/60 hover:bg-slate-800/40 motion-reduce:transition-none sm:grid-cols-[9rem_1fr] sm:gap-6">
              <p className="pt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                {job.period}
              </p>
              <div>
                <h3 className="font-semibold text-slate-100">
                  {job.role} · <span className="text-amber-300">{job.company}</span>
                </h3>
                <p className="text-sm text-slate-500">{job.location}</p>
                <p className="mt-2 leading-relaxed text-slate-400">{job.summary}</p>
                <ul className="mt-2 list-disc space-y-1 ps-5 leading-relaxed text-slate-400 marker:text-amber-300/70">
                  {job.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies used">
                  {job.stack.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </ul>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
