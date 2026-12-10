import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, ExternalLink } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { ScreenshotGallery } from "@/components/shared/ScreenshotGallery";
import { projects } from "@/data/projects";

type Params = { slug: string };

const panel = "surface p-6 sm:p-8";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.name,
    description: project.summary,
    openGraph: { title: project.name, description: project.summary },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const isLive = Boolean(project.liveUrl);
  const screenshots = project.screenshots ?? [];

  return (
    <>
      <Section className="pb-10 pt-14">
        <Container>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft size={14} aria-hidden="true" /> All projects
          </Link>

          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Project by PDT Softwares
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="min-w-0 break-words text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {project.name}
            </h1>
            {isLive ? (
              <span className="rounded-full border border-emerald-400/30 px-3 py-1 text-xs font-medium text-emerald-300">
                Live
              </span>
            ) : null}
          </div>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {project.summary}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {isLive ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-5 py-3"
              >
                Visit live site
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            ) : null}
            <Link href="/contact" className="btn-secondary px-5 py-3">
              Discuss a similar project
            </Link>
          </div>
        </Container>
      </Section>

      {screenshots.length > 0 ? (
        <Section className="pt-0">
          <Container>
            <ScreenshotGallery screenshots={screenshots} title={project.name} />
          </Container>
        </Section>
      ) : null}

      <Section className="pt-0">
        <Container className="grid gap-6 lg:grid-cols-3">
          <div className="min-w-0 space-y-6 lg:col-span-2">
            <article className={panel}>
              <h2 className="text-lg font-semibold text-foreground">The problem</h2>
              <p className="mt-3 text-sm leading-7 text-muted">{project.problem}</p>
            </article>

            <article className={panel}>
              <h2 className="text-lg font-semibold text-foreground">The solution</h2>
              <p className="mt-3 text-sm leading-7 text-muted">{project.solution}</p>
            </article>

            {project.features.length > 0 ? (
              <article className={panel}>
                <h2 className="text-lg font-semibold text-foreground">
                  Implemented capabilities
                </h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-6 text-muted"
                    >
                      <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                      <span className="min-w-0 break-words">{feature}</span>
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
            <p className="mt-2 text-sm text-foreground">
              {isLive ? "Live" : "Project details"}
            </p>

            {project.tech.length > 0 ? (
              <>
                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted">
                  Built with
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.tech.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-border px-2 py-1 text-[11px] text-foreground/75"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            <div className="mt-6 border-t border-border pt-6">
              <Link href="/projects" className="btn-secondary w-full">
                All projects
              </Link>
            </div>
          </aside>
        </Container>
      </Section>
    </>
  );
}