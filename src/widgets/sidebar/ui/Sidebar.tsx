import Image from "next/image";
import { FaGithub, FaLinkedin, FaEnvelope, FaFileArrowDown } from "react-icons/fa6";
import { profile } from "@/shared/data";
import { NavLinks } from "./NavLinks";

const socialIcons = [
  { label: "GitHub", href: "https://github.com/Abdelrahman-Mamdouh16", Icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdelrahman-mamdouh161020", Icon: FaLinkedin },
  { label: "Email", href: `mailto:${profile.email}`, Icon: FaEnvelope },
] as const;

export function Sidebar() {
  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[46%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        <Image
          src={profile.portraitPath}
          alt={`Portrait of ${profile.name}`}
          width={96}
          height={96}
          priority
          className="mb-6 h-24 w-24 rounded-full object-cover ring-2 ring-amber-300/40"
        />
        <h1 className="text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-lg font-medium text-amber-300">{profile.role}</p>
        <p className="mt-4 max-w-sm leading-relaxed text-slate-400">{profile.tagline}</p>
        <p className="mt-2 text-sm text-slate-500">{profile.location}</p>

        <div className="mt-10">
          <NavLinks />
        </div>

        <a
          href={profile.cvPath}
          download
          className="mt-10 inline-flex items-center gap-2 rounded-full border border-amber-300/50 px-5 py-2.5 text-sm font-semibold text-amber-300 transition hover:bg-amber-300 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 motion-reduce:transition-none"
        >
          <FaFileArrowDown aria-hidden="true" />
          Download CV
        </a>
      </div>

      <ul className="mt-10 flex items-center gap-5 lg:mt-0" aria-label="Social links">
        {socialIcons.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              aria-label={`${label} (opens in a new tab)`}
              className="block rounded text-2xl text-slate-400 transition hover:-translate-y-0.5 hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <Icon aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
