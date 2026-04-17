import Image from "next/image";
import Link from "next/link";
import { StarRating } from "@/components/ui/StarRating";
import { categoryLabel, discountPercent, type Product } from "@/data/products";

type Props = {
  product: Product;
};

export function ProductCard({ product }: Props) {
  const disc = discountPercent(product);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_2px_12px_rgba(20,20,20,0.08)] transition duration-300 hover:-translate-y-1 hover:border-rose-100 hover:shadow-[0_12px_28px_rgba(255,63,108,0.12)]">
      <Link
        href={`/product/${product.id}`}
        className="block outline-none ring-offset-2 focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {disc > 0 ? (
            <span className="absolute left-2 top-2 z-[1] rounded bg-green-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
              {disc}% off
            </span>
          ) : null}
          <span className="absolute right-2 top-2 z-[1] rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-neutral-700 shadow-sm backdrop-blur-sm">
            {categoryLabel(product.category)}
          </span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-neutral-500">
          {product.tag}
        </p>
        <Link href={`/product/${product.id}`}>
          <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-neutral-900 transition group-hover:text-[var(--accent)] sm:text-base">
            {product.name}
          </h3>
        </Link>
        <div className="mt-2">
          <StarRating value={product.rating} size="sm" />
        </div>
        <div className="mt-3 flex flex-wrap items-baseline gap-2">
          <span className="text-base font-bold tabular-nums text-neutral-900">
            ₹{product.price.toLocaleString()}
          </span>
          {product.mrp > product.price ? (
            <span className="text-sm text-neutral-400 line-through">
              ₹{product.mrp.toLocaleString()}
            </span>
          ) : null}
        </div>
        <div className="mt-4">
          <Link
            href={`/product/${product.id}`}
            className="inline-flex w-full items-center justify-center rounded-full border-2 border-neutral-200 bg-white py-2.5 text-sm font-bold text-[var(--accent)] transition hover:border-[var(--accent)] hover:bg-rose-50"
          >
            View product
          </Link>
        </div>
      </div>
    </article>
  );
}
