"use client";

import { useMemo, useState } from "react";
import type { Category } from "@/data/products";
import { products } from "@/data/products";
import { ProductCard } from "./ProductCard";

type Filter = "all" | Category;

const tabs: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "men", label: "Men" },
  { id: "women", label: "Women" },
  { id: "kids", label: "Kids" },
];

export function ProductGrid() {
  const [filter, setFilter] = useState<Filter>("all");

  const men = useMemo(
    () => products.filter((p) => p.category === "men"),
    [],
  );
  const women = useMemo(
    () => products.filter((p) => p.category === "women"),
    [],
  );
  const kids = useMemo(
    () => products.filter((p) => p.category === "kids"),
    [],
  );

  return (
    <section
      id="shop"
      className="scroll-mt-[4.5rem] border-t border-neutral-100 bg-[var(--surface-muted)] py-12 sm:scroll-mt-20 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl">
              Spotlight brands
            </h2>
            <p className="mt-2 max-w-xl text-sm text-neutral-600 sm:text-base">
              Hand-picked pieces with ratings, offers, and fast-view product
              pages.
            </p>
          </div>
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter by category"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                suppressHydrationWarning
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                  filter === tab.id
                    ? "bg-[var(--accent)] text-white shadow-md shadow-rose-200/50"
                    : "border border-neutral-200 bg-white text-neutral-800 shadow-sm hover:border-rose-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filter === "all" && (
          <div className="mt-12 space-y-16">
            <div>
              <h3
                id="men"
                className="scroll-mt-28 text-lg font-extrabold text-neutral-900"
              >
                Men
              </h3>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {men.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
            <div>
              <h3
                id="women"
                className="scroll-mt-28 text-lg font-extrabold text-neutral-900"
              >
                Women
              </h3>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {women.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
            <div>
              <h3
                id="kids"
                className="scroll-mt-28 text-lg font-extrabold text-neutral-900"
              >
                Kids
              </h3>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {kids.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </div>
        )}

        {filter === "men" && (
          <div
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            role="tabpanel"
          >
            {men.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {filter === "women" && (
          <div
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            role="tabpanel"
          >
            {women.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {filter === "kids" && (
          <div
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            role="tabpanel"
          >
            {kids.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
