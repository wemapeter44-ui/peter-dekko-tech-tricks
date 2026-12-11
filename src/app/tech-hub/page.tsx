import type { Metadata } from "next";
import { Container, Section } from "@/components/layout/Section";
import { PageHero } from "@/components/shared/PageHero";
import { PostCard } from "@/components/shared/PostCard";
import { posts } from "@/data/posts";

export const metadata: Metadata = {
  title: "Tech Hub",
  description:
    "Tutorials, build notes and lessons from building real software at PDT Softwares.",
};

// Full class names are written out so Tailwind can detect them
function gridClassFor(count: number) {
  if (count === 1) return "mx-auto grid max-w-md gap-5";
  if (count === 2) return "grid gap-5 sm:grid-cols-2";
  return "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";
}

export default function TechHubPage() {
  // Newest first. ISO dates (YYYY-MM-DD) sort correctly as text.
  const sorted = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <>
      <PageHero
        badge="PDT Softwares · Tech Hub"
        title="Articles and tutorials."
        description="Practical notes from real projects: engineering, tools and the lessons learned along the way."
      />

      <Section className="pt-0">
        <Container>
          {sorted.length === 0 ? (
            <div className="surface p-10 text-center text-sm text-muted">
              No articles yet. Check back soon.
            </div>
          ) : (
            <div className={gridClassFor(sorted.length)}>
              {sorted.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}