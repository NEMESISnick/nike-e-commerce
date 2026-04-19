import { db, products } from "@/db";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { CartSummary } from "@/components/cart-summary";

// Always render at request time so the product list reflects the latest DB.
export const dynamic = "force-dynamic";

function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

export default async function Home() {
  const allProducts = await db.select().from(products);

  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <CartSummary />
      <header className="mx-auto max-w-6xl px-6 pt-16 pb-8">
        <h1 className="text-4xl font-semibold tracking-tight text-black dark:text-white">
          Nike Store
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          {allProducts.length} products available
        </p>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-24">
        <ul
          data-testid="product-grid"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {allProducts.map((product) => (
            <li
              key={product.id}
              data-testid="product-card"
              className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="mb-4 aspect-square overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="text-xs uppercase tracking-wide text-zinc-500">
                {product.category}
              </span>
              <h2 className="mt-1 text-lg font-semibold text-black dark:text-white">
                {product.name}
              </h2>
              <p className="mt-1 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
                {product.description}
              </p>
              <div className="mt-auto flex items-end justify-between pt-4">
                <span className="text-lg font-medium text-black dark:text-white">
                  {formatPrice(product.priceCents)}
                </span>
                <AddToCartButton product={product} />
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
