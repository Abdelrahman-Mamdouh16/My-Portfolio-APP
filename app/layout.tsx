import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Abdelrahman Mamdouh — Full-Stack Developer",
  description:
    "Full-Stack Developer building bilingual (Arabic/English) web apps with Next.js, NestJS, React, Node.js, PostgreSQL, and MongoDB.",
  openGraph: {
    title: "Abdelrahman Mamdouh — Full-Stack Developer",
    description:
      "Full-Stack Developer building bilingual (Arabic/English) web apps with Next.js, NestJS, React, Node.js, PostgreSQL, and MongoDB.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdelrahman Mamdouh — Full-Stack Developer",
    description:
      "Full-Stack Developer building bilingual (Arabic/English) web apps with Next.js, NestJS, and React.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.className} min-h-screen bg-[#0a0a0a] text-[#ededed] flex flex-col overflow-x-hidden`}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
