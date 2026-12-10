import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { projects } from "@/data/projects";

export function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  if (featured.length === 0) return null;

  // Full class names are written out so Tailwind can detect them
  const gridClass =
    featured.length === 1
      ? "mx-auto grid max-w-md gap-5"
      : featured.length === 2
        ? "grid gap-5 sm:grid-cols-2"
        : "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="Projects we've designed and built for clients and our own products."
        />

        <div className={gridClass}>
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>

        <div className="mt-8 flex justify-center sm:justify-start">
          <Link href="/projects" className="btn-secondary group w-fit">
            View all projects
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