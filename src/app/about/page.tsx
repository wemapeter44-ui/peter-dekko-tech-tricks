import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lightbulb, ShieldCheck, Target, Users } from "lucide-react";
import { Section, SectionHeading } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About PDT Softwares, the team behind PDT Shule, PDT Stock and PDT Study, building practical software for schools, businesses and organisations.",
};

const values = [
  {
    icon: Target,
    title: "Solve the real problem",
    desc: "We start by understanding how your work actually runs, then build the simplest tool that fixes it.",
  },
  {
    icon: Users,
    title: "Clear communication",
    desc: "You'll always know what we're working on, why we're doing it, and what comes next.",
  },
  {
    icon: ShieldCheck,
    title: "Honest scope",
    desc: "We tell you what we can deliver, what it will take, and where the limits are before work begins.",
  },
  {
    icon: Lightbulb,
    title: "Built to last",
    desc: "Clean, documented code so your system can be understood, maintained and grown over time.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="PDT Softwares · About us"
        eyebrow="Who we are"
        title="Practical technology, built with care."
        description="PDT Softwares designs and builds websites, business systems and software products for schools, businesses and organisations."
      >
        <Link href="/services" className="btn-primary">
          Explore our services <ArrowRight size={16} aria-hidden="true" />
        </Link>
        <Link href="/products" className="btn-secondary">
          See our products
        </Link>
      </PageHero>

      <Section className="pt-0">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Our story
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Built from everyday problems.
            </h2>
            <div className="mt-6 space-y-5 text-base leading-7 text-muted">
              <p>
                PDT Softwares was started by Peter Dekko, a developer based in {site.location}, who builds
                software from the ground up and keeps learning with every project.
              </p>
              <p>
                Our own products, including PDT Shule, PDT Stock and PDT Study, come from one question:
                what would make everyday work in schools and businesses simpler and clearer?
              </p>
              <p>
                Our approach is to understand the problem first, build the smallest useful version, test it
                with the people who will use it, and improve it from their feedback.
              </p>
            </div>
          </div>

          <aside className="surface h-fit p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Founder
            </p>
            <h3 className="mt-3 text-xl font-semibold text-foreground">{site.author}</h3>
            <p className="mt-1 text-sm text-muted">Founder and developer, PDT Softwares</p>
            <p className="mt-5 text-sm leading-6 text-muted">
              Full-stack web developer working with React, Supabase and modern hosting, building
              web applications for schools and small businesses.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:text-foreground"
            >
              Get in touch <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </aside>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="What we value"
            title="How we work with every client"
            description="The same principles apply whether we're building a website, a school system or one of our own products."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, desc }) => (
              <article
                key={title}
                className="group flex h-full flex-col rounded-xl border border-border bg-bg-soft p-6 transition-colors hover:border-white/25"
              >
                <span className="grid size-11 place-items-center rounded-lg border border-accent/20 bg-accent/10 text-accent">
                  <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-base font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{desc}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <div className="relative overflow-hidden rounded-3xl border border-accent/20 bg-linear-to-r from-accent/[0.10] via-white/[0.025] to-accent-2/[0.08] p-7 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Work with us
                </p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Have a problem worth solving?
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Tell us what you're trying to achieve, and we'll suggest a practical way forward.
                </p>
              </div>
              <Link href="/contact" className="btn-primary shrink-0">
                Start a conversation <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}