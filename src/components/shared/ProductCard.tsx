import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import type { Product, ProductStatus } from "@/types";
import { cn } from "@/lib/utils";

const statusStyles: Record<ProductStatus, { label: string; className: string }> = {
  live: { label: "Available", className: "border-emerald-400/30 text-emerald-300" },
  beta: { label: "Beta", className: "border-accent/30 text-accent" },
  "in-development": {
    label: "In development",
    className: "border-amber-400/30 text-amber-300",
  },
  planned: { label: "Coming soon", className: "border-white/20 text-foreground/70" },
};

// Each product has its own monogram and accent colour, so cards look distinct
// even where no screenshot exists. Keyed by slug.
const identities: Record<string, { mark: string; tile: string; accent: string }> = {
  "pdt-shule": {
    mark: "SH",
    tile: "border-accent/30 bg-accent/10",
    accent: "text-accent",
  },
  "pdt-stock": {
    mark: "ST",
    tile: "border-accent-2/30 bg-accent-2/10",
    accent: "text-accent-2",
  },
  "pdt-study": {
    mark: "SD",
    tile: "border-sky-400/30 bg-sky-400/10",
    accent: "text-sky-300",
  },
  "pdt-ai": {
    mark: "AI",
    tile: "border-white/15 bg-white/5",
    accent: "text-foreground/70",
  },
};

const defaultIdentity = {
  mark: "PDT",
  tile: "border-accent/30 bg-accent/10",
  accent: "text-accent",
};

export function ProductCard({ product }: { product: Product }) {
  const status = statusStyles[product.status];
  const identity = identities[product.slug] ?? defaultIdentity;
  const hasApp = Boolean(product.ctaUrl) && product.status !== "planned";
  const detailsHref = `/products/${product.slug}`;
  const screenshot = product.screenshots?.[0];
  const highlights = product.features.slice(0, 3);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-bg-soft transition-colors hover:border-white/25">
      <Link href={detailsHref} className="flex flex-1 flex-col">
        <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden border-b border-border bg-surface">
          {screenshot ? (
            <Image
              src={screenshot}
              alt={`${product.name} screenshot`}
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              className={cn(
                "grid h-16 w-16 place-items-center rounded-xl border text-lg font-bold tracking-tight",
                identity.tile,
                identity.accent
              )}
            >
              {identity.mark}
            </span>
          )}

          <span
            className={cn(
              "absolute left-4 top-4 z-10 rounded-full border bg-bg/90 px-3 py-1 text-xs font-medium",
              status.className
            )}
          >
            {status.label}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          {product.category ? (
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {product.category}
            </p>
          ) : null}

          <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
            {product.name}
          </h3>

          <p className="mt-2 text-sm font-medium text-foreground/85">
            {product.tagline}
          </p>

          <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">
            {product.description}
          </p>

          {highlights.length > 0 ? (
            <ul className="mt-5 space-y-2">
              {highlights.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-sm text-foreground/80"
                >
                  <Check size={15} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  <span className="line-clamp-1">{feature}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Link>

      <div className="flex flex-wrap items-center gap-3 border-t border-border px-5 py-4 sm:px-6">
        <Link href={detailsHref} className="btn-secondary px-4 py-2 text-sm">
          View details
        </Link>
        {hasApp ? (
          <a
            href={product.ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary px-4 py-2 text-sm"
          >
            Open application
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        ) : (
          <span className="text-sm text-muted">Launch details soon</span>
        )}
      </div>
    </article>
  );
}