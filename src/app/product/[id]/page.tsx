import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";
import { StarRating } from "@/components/ui/StarRating";
import {
  categoryLabel,
  discountPercent,
  getProduct,
  products,
} from "@/data/products";
import type { Metadata } from "next";

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
          <nav className="text-xs text-neutral-500 sm:text-sm">
            <Link href="/" className="hover:text-[var(--accent)]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/#shop" className="hover:text-[var(--accent)]">
              {categoryLabel(product.category)}
            </Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-neutral-800">{product.name}</span>
          </nav>

          <ProductDetailClient product={product} />

          {related.length > 0 ? (
            <section className="mt-20 border-t border-neutral-100 pt-14">
              <h2 className="text-xl font-bold text-neutral-900">
                Similar products
              </h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                {related.map((p) => (
                  <Link
                    key={p.id}
                    href={`/product/${p.id}`}
                    className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-md transition hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    <div className="relative block aspect-[4/5] w-full bg-neutral-100">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        className="object-cover transition duration-300 group-hover:scale-[1.04]"
                        sizes="(max-width: 640px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-4">
                      <p className="font-semibold text-neutral-900">{p.name}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="font-bold tabular-nums text-neutral-900">
                          ₹{p.price.toLocaleString()}
                        </span>
                        {p.mrp > p.price ? (
                          <span className="text-sm text-neutral-400 line-through">
                            ₹{p.mrp.toLocaleString()}
                          </span>
                        ) : null}
                        {discountPercent(p) > 0 ? (
                          <span className="text-xs font-bold text-green-700">
                            {discountPercent(p)}% off
                          </span>
                        ) : null}
                      </div>
                      <div className="mt-2">
                        <StarRating value={p.rating} size="sm" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </main>
      <Footer />
    </>
  );
}
