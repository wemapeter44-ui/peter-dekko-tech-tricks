import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { projects } from "@/data/projects";

// Full class names are written out so Tailwind can detect them
function gridClassFor(count: number) {
  if (count === 1) return "mx-auto grid max-w-md gap-5";
  if (count === 2) return "grid gap-5 sm:grid-cols-2";
  return "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";
}

export function ProjectsGrid() {
  if (projects.length === 0) {
    return (
      <Section>
        <Container>
          <div className="surface p-10 text-center text-sm text-[color:var(--color-muted)]">
            No projects yet. Check back soon.
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <Section>
      <Container>
        <div className={gridClassFor(projects.length)}>
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Container>
    </Section>
  );
}