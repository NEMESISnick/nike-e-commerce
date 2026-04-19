"use client";

import { useCartStore } from "@/stores/cart-store";
import type { Product } from "@/db/schema";

export function AddToCartButton({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  return (
    <button
      type="button"
      onClick={() =>
        addItem({
          productId: product.id,
          name: product.name,
          priceCents: product.priceCents,
          imageUrl: product.imageUrl,
        })
      }
      className="mt-3 inline-flex h-10 items-center justify-center rounded-full bg-black px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
    >
      Add to cart
    </button>
  );
}
