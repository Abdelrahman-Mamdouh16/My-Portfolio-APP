import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { profile } from "@/shared/data";

const inter = Inter({ subsets: ["latin"], display: "swap" });

const title = `${profile.name} — ${profile.role}`;
const description =
  "Full-Stack Developer in Cairo, Egypt. React, Next.js, TypeScript, and Node.js/NestJS. Building bilingual Arabic/English ERP and e-commerce products, currently remote with Wingital (Oman).";

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://abdelrahmen-mamdouh-portfolio-app-alpha-rose.vercel.app",
  ),
  title: { default: title, template: `%s · ${profile.name}` },
  description,
  keywords: [
    "Full-Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "NestJS",
    "Node.js",
    "Cairo",
    "Egypt",
  ],
  authors: [{ name: profile.fullName }],
  openGraph: {
    type: "website",
    title,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth motion-reduce:scroll-auto">
      <body
        className={`${inter.className} bg-slate-950 text-slate-300 antialiased selection:bg-amber-300 selection:text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}
