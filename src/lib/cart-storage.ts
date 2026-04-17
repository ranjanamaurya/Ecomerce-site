import { getProduct } from "@/data/products";
import type { CartLineItem } from "@/types/cart";

export const CART_STORAGE_KEY = "ecomweb-cart";

/** Fix URLs like .../photo150345... (missing hyphen after `photo`) from old bugs or bad saves. */
export function normalizeImageUrl(url: string): string {
  if (typeof url !== "string" || !url.includes("images.unsplash.com")) {
    return url;
  }
  return url.replace(/\/photo(\d)/, "/photo-$1");
}

function isValidLine(x: unknown): x is CartLineItem {
  if (typeof x !== "object" || x === null) return false;
  const o = x as Record<string, unknown>;
  return (
    typeof o.id === "string" &&
    typeof o.name === "string" &&
    typeof o.price === "number" &&
    Number.isFinite(o.price) &&
    typeof o.image === "string" &&
    typeof o.size === "string" &&
    typeof o.quantity === "number" &&
    Number.isFinite(o.quantity) &&
    o.quantity >= 1
  );
}

function hydrateLine(line: CartLineItem): CartLineItem {
  const catalog = getProduct(line.id);
  const image = normalizeImageUrl(catalog?.image ?? line.image);
  return { ...line, image };
}

export function loadCartFromStorage(): CartLineItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const data = JSON.parse(raw) as unknown;
    if (!Array.isArray(data)) return [];
    return data.filter(isValidLine).map(hydrateLine);
  } catch {
    return [];
  }
}

export function saveCartToStorage(items: CartLineItem[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
}
