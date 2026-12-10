import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Software and digital projects built by PDT Softwares, including live applications and our approach to building practical technology for businesses, schools and organizations.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        badge="PDT SOFTWARES · PROJECTS"
        eyebrow="Our work"
        title="Software projects built for real use."
        description="A selection of software and digital projects from PDT Softwares. Each project is described by what it does and the problem it addresses."
      >
        <Link href="/contact" className="btn-primary">
          Discuss a project <ArrowRight size={17} aria-hidden="true" />
        </Link>
        <Link href="/products" className="btn-secondary">
          View our products
        </Link>
      </PageHero>

      <ProjectsGrid />
    </>
  );
}