import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-16 lg:py-20">
        <div className="max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent)]">
            Mid-season sale
          </p>
          <h1 className="mt-3 text-3xl font-extrabold leading-[1.15] tracking-tight text-neutral-900 sm:text-4xl lg:text-5xl">
            Fresh styles for{" "}
            <span className="text-[var(--accent)]">men, women & kids</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-neutral-600 sm:text-lg">
            Curated looks, honest prices, and a bag that stays with you after
            refresh — stored locally in your browser.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#shop"
              className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-200/60 transition hover:bg-[var(--accent-hover)]"
            >
              Shop now
            </Link>
            <Link
              href="#women"
              className="inline-flex items-center justify-center rounded-full border-2 border-neutral-200 bg-white px-7 py-3.5 text-sm font-bold text-neutral-800 transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Women
            </Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm sm:mx-0 sm:max-w-md">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-100 shadow-[0_20px_50px_rgba(255,63,108,0.15)] ring-1 ring-neutral-100">
            <div
              className="h-full w-full bg-cover bg-center transition duration-700 hover:scale-105"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80)",
              }}
            />
          </div>
          <div className="absolute -bottom-3 -left-2 max-w-[14rem] rounded-xl border border-neutral-100 bg-white px-4 py-3 text-sm shadow-xl sm:-left-4">
            <p className="font-bold text-neutral-900">New every week</p>
            <p className="text-xs text-neutral-500">Use the bag to save picks</p>
          </div>
        </div>
      </div>
    </section>
  );
}
