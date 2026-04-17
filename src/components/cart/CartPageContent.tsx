"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartProvider";

export function CartPageContent() {
  const { items, ready, subtotal, setLineQuantity, removeItem } = useCart();

  if (!ready) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center text-neutral-500">
        Loading your bag…
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <p className="text-lg font-semibold text-neutral-900">Your bag is empty</p>
        <p className="mt-2 text-sm text-neutral-600">
          Add items from the shop to see them here. Your cart is saved in this
          browser.
        </p>
        <Link
          href="/#shop"
          className="mt-8 inline-flex rounded-full bg-[var(--accent)] px-8 py-3 text-sm font-bold text-white shadow-lg shadow-rose-200/50 hover:bg-[var(--accent-hover)]"
        >
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-2xl font-bold text-neutral-900 sm:text-3xl">
        Shopping Bag
      </h1>
      <p className="mt-1 text-sm text-neutral-500">
        {items.length} {items.length === 1 ? "item" : "items"} · prices in INR
      </p>

      <ul className="mt-8 space-y-6">
        {items.map((line) => (
          <li
            key={`${line.id}-${line.size}`}
            className="flex gap-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-md transition hover:shadow-lg sm:gap-6 sm:p-5"
          >
            <Link
              href={`/product/${line.id}`}
              className="block h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-neutral-100 outline-none ring-offset-2 focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:h-32 sm:w-28"
            >
              <div className="relative h-full w-full">
                <Image
                  src={line.image}
                  alt={line.name}
                  fill
                  className="object-cover"
                  sizes="112px"
                />
              </div>
            </Link>
            <div className="min-w-0 flex-1">
              <Link
                href={`/product/${line.id}`}
                className="font-semibold text-neutral-900 hover:text-[var(--accent)]"
              >
                {line.name}
              </Link>
              <p className="mt-1 text-sm text-neutral-600">
                Size: <span className="font-semibold">{line.size}</span>
              </p>
              <p className="mt-2 text-base font-bold tabular-nums text-neutral-900">
                ₹{line.price.toLocaleString()}
                <span className="ml-2 text-sm font-normal text-neutral-500">
                  each
                </span>
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50">
                  <button
                    type="button"
                    onClick={() =>
                      setLineQuantity(line.id, line.size, line.quantity - 1)
                    }
                    className="px-3 py-2 text-lg font-medium text-neutral-700 hover:bg-neutral-100"
                    aria-label="Decrease quantity"
                    suppressHydrationWarning
                  >
                    −
                  </button>
                  <span className="min-w-8 px-2 text-center text-sm font-bold tabular-nums">
                    {line.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setLineQuantity(line.id, line.size, line.quantity + 1)
                    }
                    className="px-3 py-2 text-lg font-medium text-neutral-700 hover:bg-neutral-100"
                    aria-label="Increase quantity"
                    suppressHydrationWarning
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(line.id, line.size)}
                  className="text-sm font-bold text-[var(--accent)] hover:underline"
                  suppressHydrationWarning
                >
                  Remove
                </button>
              </div>
            </div>
            <div className="hidden shrink-0 text-right sm:block">
              <p className="text-sm text-neutral-500">Subtotal</p>
              <p className="mt-1 text-lg font-bold tabular-nums text-neutral-900">
                ₹{(line.price * line.quantity).toLocaleString()}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-col gap-4 border-t border-neutral-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/#shop"
          className="text-center text-sm font-bold text-[var(--accent)] hover:underline sm:text-left"
        >
          ← Continue shopping
        </Link>
        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 px-6 py-4 text-right shadow-inner">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Total amount
          </p>
          <p className="mt-1 text-2xl font-bold tabular-nums text-neutral-900">
            ₹{subtotal.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            Demo only — no checkout
          </p>
        </div>
      </div>
    </div>
  );
}
