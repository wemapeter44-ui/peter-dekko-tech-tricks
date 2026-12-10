import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { ProductsGrid } from "@/components/sections/ProductsGrid";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Software products by PDT Softwares, including PDT Shule for school management, PDT Stock for inventory, PDT Study for AI-assisted learning and PDT AI, an offline assistant in development.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        badge="PDT Softwares · Products"
        eyebrow="Our products"
        title="Software built to solve real problems."
        description="PDT Softwares builds products for schools, businesses and learners. Each one is at its own stage of development, and this page is updated as they launch."
      >
        <Link href="/contact" className="btn-primary">
          Discuss a product <ArrowRight size={17} aria-hidden="true" />
        </Link>
        <Link href="/services" className="btn-secondary">
          Explore our services
        </Link>
      </PageHero>

      <Section className="pt-0">
        <Container>
          <ProductsGrid />
        </Container>
      </Section>
    </>
  );
}