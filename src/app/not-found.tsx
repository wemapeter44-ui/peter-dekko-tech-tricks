import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/layout/Section";

export default function NotFound() {
  return (
    <Section>
      <Container className="flex flex-col items-center py-12 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Error 404
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-md text-sm leading-6 text-muted">
          The page you're looking for may have moved or no longer exists.
        </p>
        <Link href="/" className="btn-primary mt-8 px-6">
          Back to home <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </Container>
    </Section>
  );
}