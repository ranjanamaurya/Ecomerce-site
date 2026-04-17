"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartProvider";
import {
  categoryLabel,
  discountPercent,
  type Product,
} from "@/data/products";
import { ProductGallery } from "./ProductGallery";
import { SizeSelector } from "./SizeSelector";
import { StarRating } from "@/components/ui/StarRating";

type Props = {
  product: Product;
};

export function ProductDetailClient({ product }: Props) {
  const { addItem } = useCart();
  const [size, setSize] = useState<string | null>(null);
  const [sizeError, setSizeError] = useState<string | null>(null);

  const disc = discountPercent(product);

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!size) {
      setSizeError("Please select a size");
      return;
    }
    setSizeError(null);
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size,
      quantity: 1,
    });
  };

  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-12">
      <ProductGallery alt={product.name} images={product.images} />

      <div className="flex flex-col">
        <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
          {product.tag} · {categoryLabel(product.category)}
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl lg:text-4xl">
          {product.name}
        </h1>

        <div className="mt-4">
          <StarRating
            value={product.rating}
            reviewCount={product.reviewCount}
            size="md"
          />
        </div>

        <div className="mt-6 flex flex-wrap items-baseline gap-3">
          <span className="text-3xl font-bold tabular-nums text-neutral-900">
            ₹{product.price.toLocaleString()}
          </span>
          {product.mrp > product.price ? (
            <>
              <span className="text-lg text-neutral-400 line-through">
                ₹{product.mrp.toLocaleString()}
              </span>
              {disc > 0 ? (
                <span className="rounded-md bg-green-100 px-2 py-0.5 text-sm font-bold text-green-800">
                  {disc}% OFF
                </span>
              ) : null}
            </>
          ) : null}
        </div>
        <p className="mt-2 text-xs font-medium text-green-700">
          Inclusive of all taxes
        </p>

        <p className="mt-6 leading-relaxed text-neutral-600">
          {product.description}
        </p>

        <div className="mt-8 border-t border-neutral-100 pt-8">
          <SizeSelector
            value={size}
            onChange={(s) => {
              setSize(s);
              setSizeError(null);
            }}
            error={sizeError ?? undefined}
          />
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch">
          <button
            type="button"
            onClick={handleAddToCart}
            suppressHydrationWarning
            className="grow rounded-full bg-[var(--accent)] px-8 py-4 text-center text-base font-bold text-white shadow-lg shadow-rose-200/60 transition hover:bg-[var(--accent-hover)] active:scale-[0.99]"
          >
            ADD TO CART
          </button>
          <Link
            href="/#shop"
            className="inline-flex items-center justify-center rounded-full border-2 border-neutral-200 bg-white px-8 py-4 text-center text-base font-semibold text-neutral-800 transition hover:border-neutral-300"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
