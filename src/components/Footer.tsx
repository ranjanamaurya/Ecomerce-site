import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-neutral-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        <div>
          <p className="text-lg font-extrabold">
            <span className="text-[var(--accent)]">style</span>
            <span className="lowercase text-neutral-900">mint</span>
          </p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-neutral-600">
            Demo storefront — cart saved with{" "}
            <span className="font-semibold">localStorage</span>. No backend.
          </p>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-neutral-900">
            Shop
          </p>
          <ul className="mt-3 space-y-2 text-sm text-neutral-600">
            <li>
              <Link href="/#shop" className="hover:text-[var(--accent)]">
                All products
              </Link>
            </li>
            <li>
              <Link href="/#men" className="hover:text-[var(--accent)]">
                Men
              </Link>
            </li>
            <li>
              <Link href="/#women" className="hover:text-[var(--accent)]">
                Women
              </Link>
            </li>
            <li>
              <Link href="/#kids" className="hover:text-[var(--accent)]">
                Kids
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-[var(--accent)]">
                Shopping bag
              </Link>
            </li>
          </ul>
        </div>
        <div className="sm:col-span-2 lg:col-span-1">
          <p className="text-sm font-bold uppercase tracking-wide text-neutral-900">
            Newsletter
          </p>
          <p className="mt-2 text-sm text-neutral-600">
            Get launches & offers (demo — not connected).
          </p>
          <div className="mt-3 flex gap-2">
            <input
              type="email"
              placeholder="Email address"
              className="min-w-0 flex-1 rounded-full border border-neutral-200 bg-[var(--surface-muted)] px-4 py-2.5 text-sm outline-none ring-[var(--accent)]/30 placeholder:text-neutral-400 focus:ring-2"
              readOnly
              aria-label="Email (demo)"
              suppressHydrationWarning
            />
            <button
              type="button"
              className="shrink-0 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--accent-hover)]"
              suppressHydrationWarning
            >
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>
      <div className="border-t border-neutral-100 py-4 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} stylemint · Built with Next.js 15
      </div>
    </footer>
  );
}
