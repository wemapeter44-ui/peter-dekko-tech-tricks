import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, ExternalLink } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { ScreenshotGallery } from "@/components/shared/ScreenshotGallery";
import { products } from "@/data/products";
import type { ProductStatus } from "@/types";
import { cn } from "@/lib/utils";

type Params = { slug: string };

const statusStyles: Record<ProductStatus, { label: string; className: string }> = {
  live: { label: "Available", className: "border-emerald-400/30 text-emerald-300" },
  beta: { label: "Beta", className: "border-accent/30 text-accent" },
  "in-development": {
    label: "In development",
    className: "border-amber-400/30 text-amber-300",
  },
  planned: { label: "Coming soon", className: "border-white/20 text-foreground/70" },
};

const panel = "surface p-6 sm:p-8";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.tagline,
    openGraph: { title: product.name, description: product.tagline },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const status = statusStyles[product.status];
  const hasApp = Boolean(product.ctaUrl) && product.status !== "planned";
  const hasScreenshots = Boolean(product.screenshots && product.screenshots.length > 0);

  return (
    <>
      <Section className="pb-10 pt-14">
        <Container>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft size={14} aria-hidden="true" /> All products
          </Link>

          {product.category ? (
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {product.category}
            </p>
          ) : null}

          <div
            className={cn(
              "flex flex-wrap items-center gap-3",
              product.category ? "mt-3" : "mt-8"
            )}
          >
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {product.name}
            </h1>
            <span
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium",
                status.className
              )}
            >
              {status.label}
            </span>
          </div>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {product.tagline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {hasApp ? (
              <a
                href={product.ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-5 py-3"
              >
                {product.ctaLabel}
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex items-center text-sm text-muted">
                This product is coming soon. Launch details will be shared soon.
              </span>
            )}
            <Link href="/contact" className="btn-secondary px-5 py-3">
              Enquire about this product
            </Link>
          </div>
        </Container>
      </Section>

      {hasScreenshots ? (
        <Section className="pt-0">
          <Container>
            <ScreenshotGallery
              screenshots={product.screenshots ?? []}
              title={product.name}
            />
          </Container>
        </Section>
      ) : null}

      <Section className="pt-0">
        <Container className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <article className={panel}>
              <h2 className="text-lg font-semibold text-foreground">Overview</h2>
              <p className="mt-3 text-sm leading-7 text-muted">
                {product.description}
              </p>
            </article>

            <article className={panel}>
              <h2 className="text-lg font-semibold text-foreground">
                The problem it solves
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted">
                {product.problem}
              </p>
            </article>

            {product.features.length > 0 ? (
              <article className={panel}>
                <h2 className="text-lg font-semibold text-foreground">
                  Key capabilities
                </h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-6 text-muted"
                    >
                      <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ) : null}
          </div>

          <aside className="surface h-fit p-6 lg:sticky lg:top-24">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Status
            </p>
            <p className="mt-2 text-sm text-foreground">{status.label}</p>

            {product.tech.length > 0 ? (
              <>
                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted">
                  Built with
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {product.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-border px-2 py-1 text-[11px] text-foreground/75"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </>
            ) : null}

            <div className="mt-6 border-t border-border pt-6">
              <Link href="/products" className="btn-secondary w-full">
                All products
              </Link>
            </div>
          </aside>
        </Container>
      </Section>
    </>
  );
}