export function Tag({ children }: { children: string }) {
  return (
    <li className="rounded-full bg-amber-400/10 px-3 py-1 text-xs font-medium leading-5 text-amber-300">
      {children}
    </li>
  );
}
