import { profile } from "@/shared/data";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-800 pt-8 text-sm leading-relaxed text-slate-500">
      <p>
        Built with Next.js, TypeScript, and Tailwind CSS. Designed for clarity
        and speed — no heavy 3D, just content that loads fast.
      </p>
      <p className="mt-2">
        © {new Date().getFullYear()} {profile.fullName}. {profile.location}.
      </p>
    </footer>
  );
}
