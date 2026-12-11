import { Container } from "@/components/layout/Container";

export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="py-20 sm:py-24">
      <span className="sr-only">Loading</span>

      <Container>
        <div className="h-3 w-28 animate-pulse rounded-full bg-white/[0.06]" />
        <div className="mt-6 h-10 w-2/3 max-w-md animate-pulse rounded-xl bg-white/[0.06]" />
        <div className="mt-4 h-4 w-1/2 max-w-sm animate-pulse rounded-md bg-white/[0.06]" />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="surface h-48 animate-pulse bg-white/[0.04]"
            />
          ))}
        </div>
      </Container>
    </div>
  );
}