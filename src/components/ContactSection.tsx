import React from "react";
import { profile, socials } from "@/src/data/portfolio";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { HiOutlineEnvelope } from "react-icons/hi2";

export default function ContactSection() {
  const secondarySocials = socials.filter((s) => s.label !== "Email");

  return (
    <section id="contact" className="relative z-10 border-b border-[#262626] py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#262626] bg-[#141414] p-8 sm:p-12 lg:p-16">
          <p className="text-xs font-medium uppercase tracking-widest text-[#a1a1a1]">
            CONTACT
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-[#ededed] sm:text-5xl">
            Let&apos;s build something together.
          </h2>
          <p className="mt-4 max-w-xl text-base text-[#a1a1a1] sm:text-lg">
            Open to full-time remote roles and freelance projects.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-[10px] bg-[#ededed] px-5 py-3 text-sm font-medium text-[#0a0a0a] transition-opacity hover:opacity-90"
            >
              <HiOutlineEnvelope className="h-4 w-4" aria-hidden="true" />
              <span>Email me</span>
            </a>

            {secondarySocials.map((social) => {
              const icon =
                social.label === "LinkedIn" ? (
                  <FaLinkedin className="h-4 w-4" aria-hidden="true" />
                ) : social.label === "GitHub" ? (
                  <FaGithub className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                );

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-[10px] border border-[#262626] bg-[#0a0a0a] px-4 py-3 text-sm font-medium text-[#ededed] transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
                >
                  {icon}
                  <span>{social.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
