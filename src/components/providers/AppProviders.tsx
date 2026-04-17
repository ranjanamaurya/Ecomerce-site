"use client";

import { CartProvider } from "@/context/CartProvider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return <CartProvider>{children}</CartProvider>;
}
