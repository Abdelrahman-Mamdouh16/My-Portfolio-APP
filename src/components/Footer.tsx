import React from "react";
import { profile, socials } from "@/src/data/portfolio";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { HiOutlineEnvelope } from "react-icons/hi2";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-[#0a0a0a] py-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-sm text-[#a1a1a1]">
          &copy; {year} {profile.name}
        </p>

        <ul className="flex items-center gap-5">
          {socials.map((social) => {
            const icon =
              social.label === "LinkedIn" ? (
                <FaLinkedin className="h-4 w-4" aria-hidden="true" />
              ) : social.label === "GitHub" ? (
                <FaGithub className="h-4 w-4" aria-hidden="true" />
              ) : social.label === "WhatsApp" ? (
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <HiOutlineEnvelope className="h-4 w-4" aria-hidden="true" />
              );

            return (
              <li key={social.label}>
                <a
                  href={social.href}
                  target={social.label === "Email" ? undefined : "_blank"}
                  rel={social.label === "Email" ? undefined : "noreferrer"}
                  aria-label={social.label}
                  className="text-[#a1a1a1] transition-colors hover:text-[#22d3ee]"
                >
                  {icon}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}
