import type { Metadata } from "next";
import { CartPageContent } from "@/components/cart/CartPageContent";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Shopping Bag",
  description: "Review items in your bag. Cart is saved in your browser.",
};

export default function CartPage() {
  return (
    <>
      <Header />
      <main className="min-h-[50vh] flex-1 bg-[var(--surface-muted)]">
        <CartPageContent />
      </main>
      <Footer />
    </>
  );
}
