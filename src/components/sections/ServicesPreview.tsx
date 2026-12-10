import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { getServiceIcon } from "@/components/shared/ServiceCard";
import { services } from "@/data/services";

export function ServicesPreview() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="What we do"
          title="Technology built to move businesses forward."
          description="From websites and web applications to AI solutions and ongoing support, we build practical digital solutions for businesses, schools and organisations."
        />

        <ul className="divide-y divide-white/10 border-y border-white/10">
          {services.map((service) => {
            const Icon = getServiceIcon(service.icon);
            return (
              <li key={service.slug} className="flex gap-4 py-6 sm:gap-6">
                <Icon
                  size={20}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-cyan-300"
                />
                <div className="min-w-0 sm:grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] sm:gap-8">
                  <h3 className="text-base font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[color:var(--color-muted)] sm:mt-0">
                    {service.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-6 text-[color:var(--color-muted)]">
            Not sure which service fits your needs? Tell us what you're trying to achieve.
          </p>
          <Link href="/services" className="btn-secondary group w-fit shrink-0">
            Explore all services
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