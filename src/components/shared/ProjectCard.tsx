import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";

export function ProjectCard({ project }: { project: Project }) {
  // Initials for the fallback tile, e.g. "Ribe Boys Portal" -> "RB"
  const initials = project.name
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="surface group flex h-full flex-col overflow-hidden transition hover:border-accent/40"
    >
      {project.cover ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border">
          <Image
            src={project.cover}
            alt={`${project.name} preview`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <div className="flex aspect-[16/9] w-full items-center justify-center border-b border-border bg-surface">
          <span
            aria-hidden="true"
            className="grid h-16 w-16 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-lg font-bold tracking-tight text-accent"
          >
            {initials}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
            {project.name}
          </h3>
          <ArrowUpRight
            size={16}
            aria-hidden="true"
            className="mt-1 shrink-0 text-muted transition group-hover:text-accent"
          />
        </div>

        <p className="mt-2 text-sm leading-6 text-muted">{project.summary}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-md border border-border px-2 py-0.5 text-[11px] text-muted"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}