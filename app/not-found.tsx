import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-start justify-center px-6">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">404</p>
      <h1 className="mt-3 text-4xl font-bold text-slate-100">Page not found</h1>
      <p className="mt-4 leading-relaxed text-slate-400">
        This portfolio is a single page — everything lives on the home page.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full border border-amber-300/50 px-5 py-2.5 text-sm font-semibold text-amber-300 transition hover:bg-amber-300 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 motion-reduce:transition-none"
      >
        Back to home
      </Link>
    </main>
  );
}
