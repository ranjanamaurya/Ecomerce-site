"use client";

import { PRODUCT_SIZES } from "@/data/products";

type Props = {
  value: string | null;
  onChange: (size: string) => void;
  error?: string;
};

export function SizeSelector({ value, onChange, error }: Props) {
  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-semibold text-neutral-900">
          Select Size <span className="text-[var(--accent)]">*</span>
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {PRODUCT_SIZES.map((s) => {
          const selected = value === s;
          return (
            <button
              key={s}
              type="button"
              onClick={() => onChange(s)}
              suppressHydrationWarning
              className={`min-h-11 min-w-12 rounded-lg border-2 px-4 py-2 text-sm font-semibold transition ${
                selected
                  ? "border-[var(--accent)] bg-rose-50 text-[var(--accent)] shadow-sm"
                  : "border-neutral-200 bg-white text-neutral-800 hover:border-neutral-400"
              }`}
            >
              {s}
            </button>
          );
        })}
      </div>
      {error ? (
        <p className="text-sm font-medium text-red-600" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
