import { profile } from "@/shared/data";
import { Reveal, SectionHeading } from "@/shared/ui";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24">
      <SectionHeading id="contact">Contact</SectionHeading>
      <Reveal>
        <p className="max-w-md leading-relaxed text-slate-400">
          I&apos;m open to full-stack roles — remote, in Egypt, or relocating to
          the Gulf. The fastest way to reach me is email.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 motion-reduce:transition-none"
          >
            {profile.email}
          </a>
          <a
            href={profile.phoneHref}
            className="rounded-full border border-slate-600 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-amber-300 hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 motion-reduce:transition-none"
          >
            {profile.phone}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
