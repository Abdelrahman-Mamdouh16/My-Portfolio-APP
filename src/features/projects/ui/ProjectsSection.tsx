import { projects } from "@/shared/data";
import { Reveal, SectionHeading, Tag } from "@/shared/ui";

export function ProjectsSection() {
  const featured = projects.filter((project) => project.featured);
  const archive = projects.filter((project) => !project.featured);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-24">
      <SectionHeading id="projects">Projects</SectionHeading>
      <ul className="space-y-4">
        {featured.map((project, index) => (
          <Reveal key={project.title} delay={index * 0.05}>
            <li className="group rounded-2xl border border-slate-800 bg-slate-900/40 p-5 transition hover:-translate-y-0.5 hover:border-amber-300/40 hover:bg-slate-800/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {project.period} · {project.context}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-slate-100 transition group-hover:text-amber-300 motion-reduce:transition-none">
                {project.title}
              </h3>
              <p className="mt-2 leading-relaxed text-slate-400">{project.description}</p>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies used">
                {project.stack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </ul>
            </li>
          </Reveal>
        ))}
      </ul>

      <h3 className="mb-4 mt-12 text-sm font-bold uppercase tracking-[0.2em] text-slate-300">
        Earlier work
      </h3>
      <ul className="divide-y divide-slate-800">
        {archive.map((project) => (
          <li key={project.title} className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {project.period}
            </p>
            <div>
              <p className="font-medium text-slate-200">
                {project.title}
                <span className="text-slate-500"> · {project.context}</span>
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">{project.description}</p>
              <p className="mt-1 text-xs text-slate-500">{project.stack.join(" · ")}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
