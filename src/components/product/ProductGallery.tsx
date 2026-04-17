"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  alt: string;
  images: string[];
};

export function ProductGallery({ alt, images }: Props) {
  const safe = images.filter(Boolean);
  const [active, setActive] = useState(0);
  const main = safe[active] ?? safe[0];

  if (!main) return null;

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
      <div className="order-2 flex shrink-0 flex-row gap-2 overflow-x-auto pb-1 sm:order-1 sm:w-20 sm:flex-col sm:pb-0">
        {safe.map((src, i) => (
          <button
            key={`${src}-${i}`}
            type="button"
            onClick={() => setActive(i)}
            className={`relative block h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 bg-neutral-100 p-0 sm:h-[4.5rem] sm:w-full ${
              i === active
                ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/25"
                : "border-neutral-200 hover:border-neutral-300"
            }`}
            aria-label={`View image ${i + 1}`}
            suppressHydrationWarning
          >
            <span className="relative block h-full w-full">
              <Image
                src={src}
                alt={`${alt} — view ${i + 1}`}
                fill
                className="object-cover"
                sizes="80px"
              />
            </span>
          </button>
        ))}
      </div>
      <div className="relative order-1 aspect-[3/4] w-full overflow-hidden rounded-2xl bg-neutral-100 shadow-[0_8px_30px_rgba(0,0,0,0.08)] sm:order-2 sm:min-h-[28rem]">
        <Image
          src={main}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />
      </div>
    </div>
  );
}
