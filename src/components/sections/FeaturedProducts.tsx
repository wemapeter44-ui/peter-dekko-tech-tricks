import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { ProductCard } from "@/components/shared/ProductCard";
import { products } from "@/data/products";

export function FeaturedProducts() {
  const featured = products.filter((p) => p.featured);
  if (featured.length === 0) return null;

  // Full class names are written out so Tailwind can detect them
  const gridClass =
    featured.length > 1
      ? "grid gap-5 sm:grid-cols-2"
      : "mx-auto grid max-w-2xl gap-5";

  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Products"
          title="Software products"
          description="Software products designed and built by PDT Softwares for schools, businesses and learners."
        />

        <div className={gridClass}>
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        <div className="mt-8 flex justify-center sm:justify-start">
          <Link href="/products" className="btn-secondary group w-fit">
            View all products
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </Container>
    </Section>
  );
}