interface SectionHeadingProps {
  id: string;
  children: string;
}

export function SectionHeading({ id, children }: SectionHeadingProps) {
  return (
    <h2
      id={`${id}-heading`}
      className="mb-8 flex items-center gap-4 text-sm font-bold uppercase tracking-[0.2em] text-slate-100 lg:sr-only"
    >
      {children}
      <span aria-hidden="true" className="h-px flex-1 bg-slate-700/60 lg:hidden" />
    </h2>
  );
}
