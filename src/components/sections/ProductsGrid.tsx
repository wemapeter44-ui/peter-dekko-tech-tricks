import { ProductCard } from "@/components/shared/ProductCard";
import { products } from "@/data/products";

// Full class names are written out so Tailwind can detect them
function gridClassFor(count: number) {
  if (count === 1) return "mx-auto grid max-w-md gap-5";
  return "grid gap-5 sm:grid-cols-2";
}

export function ProductsGrid() {
  if (products.length === 0) {
    return (
      <div className="surface p-10 text-center text-sm text-[color:var(--color-muted)]">
        No products yet. Check back soon.
      </div>
    );
  }

  const available = products.filter((p) => p.status !== "planned");
  const upcoming = products.filter((p) => p.status === "planned");

  return (
    <div className="space-y-14">
      {available.length > 0 ? (
        <div>
          <h2 className="mb-6 text-lg font-semibold">Available products</h2>
          <div className={gridClassFor(available.length)}>
            {available.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      ) : null}

      {upcoming.length > 0 ? (
        <div>
          <h2 className="mb-6 text-lg font-semibold">Coming soon</h2>
          <div className={gridClassFor(upcoming.length)}>
            {upcoming.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}