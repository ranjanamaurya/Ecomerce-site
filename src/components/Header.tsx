import Link from "next/link";
import { CartLink } from "@/components/CartLink";

const categories = [
  { href: "/#men", label: "Men" },
  { href: "/#women", label: "Women" },
  { href: "/#kids", label: "Kids" },
  { href: "/#shop", label: "Home & Living" },
  { href: "/#shop", label: "Beauty" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white shadow-[0_1px_0_rgba(0,0,0,0.04)]">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="shrink-0 text-xl font-extrabold tracking-tight text-neutral-900 sm:text-2xl"
        >
          <span className="text-[var(--accent)]">style</span>
          <span className="lowercase">mint</span>
        </Link>

        <nav
          className="scrollbar-hide ml-2 flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-0.5 sm:ml-6 sm:gap-2"
          aria-label="Categories"
        >
          {categories.map((c) => (
            <Link
              key={c.label}
              href={c.href}
              className="shrink-0 rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-neutral-700 transition hover:bg-rose-50 hover:text-[var(--accent)] sm:px-4 sm:text-sm"
            >
              {c.label}
            </Link>
          ))}
        </nav>

        <CartLink />
      </div>
    </header>
  );
}
