import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageSquareText } from "lucide-react";
import { Section, SectionHeading } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/shared/PageHero";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website design and development, custom web applications, business management systems, software development, AI solutions, automation and technical support from PDT Softwares.",
};

const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We learn about your goals, users and requirements before recommending a solution.",
  },
  {
    step: "02",
    title: "Planning",
    description:
      "We agree on the scope, timeline and cost before development begins.",
  },
  {
    step: "03",
    title: "Development",
    description:
      "We build in stages and share progress so you can review and give feedback.",
  },
  {
    step: "04",
    title: "Launch & support",
    description:
      "We prepare the solution for launch and provide support when you need it.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        badge="PDT SOFTWARES · SERVICES"
        eyebrow="Our services"
        title="Technology built to move businesses forward."
        description="We build websites, web applications, business systems, custom software, AI solutions and automation for businesses, schools and organizations, and we support them after launch."
      >
        <Link href="/contact" className="btn-primary">
          Discuss your project <ArrowRight size={17} aria-hidden="true" />
        </Link>
        <Link href="/products" className="btn-secondary">
          View our products
        </Link>
      </PageHero>

      <Section className="pt-0">
        <Container>
          <SectionHeading
            eyebrow="What we offer"
            title="Seven services for businesses, schools and organizations."
            description="Each service can be delivered on its own or combined with others as your needs grow."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}

            <div className="flex flex-col justify-between rounded-xl border border-accent/25 bg-accent/5 p-6 sm:p-7">
              <div>
                <MessageSquareText size={22} className="text-accent" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
                  Not sure which service fits?
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Tell us what you are trying to achieve and we will recommend a practical way forward.
                </p>
              </div>
              <Link href="/contact" className="btn-primary mt-8 w-fit">
                Contact us <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="Our process"
            title="From idea to launch"
            description="A clear process keeps expectations understood from the start."
          />

          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item) => (
              <li key={item.step} className="rounded-xl border border-border bg-bg-soft p-6">
                <span className="text-sm font-semibold text-accent">{item.step}</span>
                <h3 className="mt-4 text-base font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <div className="flex flex-col items-start gap-6 rounded-xl border border-border bg-bg-soft p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div className="max-w-xl">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Have a project in mind?
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
                Share your goals with us and we will discuss the right solution for your organization.
              </p>
            </div>
            <Link href="/contact" className="btn-primary shrink-0">
              Start a project <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}