"use client";

import { useSyncExternalStore } from "react";
import { useCartStore } from "@/stores/cart-store";

function subscribe(onStoreChange: () => void) {
  return useCartStore.subscribe(onStoreChange);
}

function getSnapshot() {
  const items = useCartStore.getState().items;
  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalCents = items.reduce(
    (sum, i) => sum + i.priceCents * i.quantity,
    0,
  );
  return { count, totalCents };
}

function getServerSnapshot() {
  return { count: 0, totalCents: 0 };
}

export function CartSummary() {
  const { count, totalCents } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  return (
    <div className="fixed right-6 top-6 z-50 rounded-full border border-zinc-200 bg-white/90 px-4 py-2 text-sm shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-black/70">
      <span className="font-medium">Cart:</span>{" "}
      <span data-testid="cart-item-count">{count}</span> items · $
      {(totalCents / 100).toFixed(2)}
    </div>
  );
}
