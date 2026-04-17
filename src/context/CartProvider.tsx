"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  loadCartFromStorage,
  saveCartToStorage,
} from "@/lib/cart-storage";
import type { CartLineItem } from "@/types/cart";

type AddPayload = {
  id: string;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity?: number;
};

function isPlainAddPayload(x: unknown): x is AddPayload {
  if (x === null || typeof x !== "object" || Array.isArray(x)) return false;
  if ("nativeEvent" in x || "preventDefault" in x) return false;
  const o = x as Record<string, unknown>;
  return (
    typeof o.id === "string" &&
    typeof o.name === "string" &&
    typeof o.price === "number" &&
    Number.isFinite(o.price) &&
    typeof o.image === "string" &&
    typeof o.size === "string" &&
    (o.quantity === undefined ||
      (typeof o.quantity === "number" && Number.isFinite(o.quantity)))
  );
}

type CartContextValue = {
  items: CartLineItem[];
  ready: boolean;
  itemCount: number;
  subtotal: number;
  addItem: (payload: AddPayload) => void;
  removeItem: (productId: string, size: string) => void;
  setLineQuantity: (productId: string, size: string, quantity: number) => void;
  toast: string | null;
  dismissToast: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const TOAST_MS = 3200;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartLineItem[]>([]);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setItems(loadCartFromStorage());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    saveCartToStorage(items);
  }, [items, ready]);

  const dismissToast = useCallback(() => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = null;
    setToast(null);
  }, []);

  const showToast = useCallback((message: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    const safe =
      typeof message === "string" && message.trim().length > 0
        ? message
        : "Added to your bag";
    setToast(safe);
    toastTimer.current = setTimeout(() => {
      setToast(null);
      toastTimer.current = null;
    }, TOAST_MS);
  }, []);

  const persistNow = useCallback((next: CartLineItem[]) => {
    try {
      saveCartToStorage(next);
    } catch {
      // Ignore storage write errors (private mode, quota, etc.)
    }
  }, []);

  const addItem = useCallback(
    (payload: AddPayload) => {
      if (!isPlainAddPayload(payload)) {
        return;
      }
      const qty = payload.quantity ?? 1;
      setItems((prev) => {
        const i = prev.findIndex(
          (p) => p.id === payload.id && p.size === payload.size,
        );
        if (i >= 0) {
          const next = [...prev];
          next[i] = {
            ...next[i],
            quantity: next[i].quantity + qty,
          };
          persistNow(next);
          return next;
        }
        const next = [
          ...prev,
          {
            id: payload.id,
            name: payload.name,
            price: payload.price,
            image: payload.image,
            size: payload.size,
            quantity: qty,
          },
        ];
        persistNow(next);
        return next;
      });
      showToast(
        `${payload.name} · Size ${payload.size} — added to your bag`,
      );
    },
    [persistNow, showToast],
  );

  const removeItem = useCallback((productId: string, size: string) => {
    setItems((prev) => {
      const next = prev.filter((p) => !(p.id === productId && p.size === size));
      persistNow(next);
      return next;
    });
  }, [persistNow]);

  const setLineQuantity = useCallback(
    (productId: string, size: string, quantity: number) => {
      if (quantity < 1) {
        removeItem(productId, size);
        return;
      }
      setItems((prev) => {
        const next = prev.map((p) =>
          p.id === productId && p.size === size ? { ...p, quantity } : p,
        );
        persistNow(next);
        return next;
      });
    },
    [persistNow, removeItem],
  );

  const subtotal = useMemo(
    () =>
      items.reduce((sum, line) => sum + line.price * line.quantity, 0),
    [items],
  );

  const itemCount = useMemo(
    () => items.reduce((n, line) => n + line.quantity, 0),
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      ready,
      itemCount,
      subtotal,
      addItem,
      removeItem,
      setLineQuantity,
      toast,
      dismissToast,
    }),
    [
      items,
      ready,
      itemCount,
      subtotal,
      addItem,
      removeItem,
      setLineQuantity,
      toast,
      dismissToast,
    ],
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      {toast ? (
        <div
          className="fixed bottom-4 left-1/2 z-[100] max-w-[min(92vw,24rem)] -translate-x-1/2 rounded-lg border border-neutral-200 bg-white px-4 py-3 text-sm font-medium text-neutral-900 shadow-lg"
          role="status"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-white">
              ✓
            </span>
            <p className="leading-snug">{toast}</p>
            <button
              type="button"
              onClick={() => dismissToast()}
              className="ml-1 shrink-0 rounded p-0.5 text-neutral-500 hover:bg-neutral-100"
              aria-label="Dismiss"
              suppressHydrationWarning
            >
              ×
            </button>
          </div>
        </div>
      ) : null}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
