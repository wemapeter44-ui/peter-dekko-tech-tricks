import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact PDT Softwares on WhatsApp, email or phone to start a project or ask a question.",
};

// Converts a Kenyan phone number to the international format wa.me expects, e.g. 0712 345 678 -> 254712345678
function toWhatsAppNumber(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("0") ? `254${digits.slice(1)}` : digits;
}

function WhatsAppIcon({ size = 21 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.8 11.8 0 0 0 12.1 0C5.56 0 .24 5.32.24 11.86c0 2.09.55 4.13 1.59 5.93L.14 24l6.36-1.67a11.9 11.9 0 0 0 5.6 1.42h.01c6.54 0 11.86-5.32 11.86-11.86a11.8 11.8 0 0 0-3.45-8.41ZM12.1 21.74a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.77.99 1.01-3.67-.23-.38a9.84 9.84 0 0 1-1.51-5.23c0-5.46 4.44-9.9 9.91-9.9a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.88-9.91 9.88Zm5.43-7.41c-.3-.15-1.77-.87-2.05-.97-.28-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.49-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

const steps = [
  {
    title: "Send us a message",
    desc: "Tell us what you want to build, or the service you're interested in.",
  },
  {
    title: "We ask a few questions",
    desc: "We clarify your goals, requirements and budget.",
  },
  {
    title: "Receive a clear proposal",
    desc: "You get the approach, timeline and cost before any work begins.",
  },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const serviceName = service?.slice(0, 100);

  const number = site.phone ? toWhatsAppNumber(site.phone) : "";
  const message = serviceName
    ? `Hello PDT Softwares, I'd like to enquire about ${serviceName}.`
    : "Hello PDT Softwares, I'd like to discuss a project.";
  const whatsappHref = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  const contactCards = [
    {
      label: "Email",
      value: site.email,
      href: `mailto:${site.email}`,
      Icon: Mail,
    },
    {
      label: "Phone",
      value: site.phone,
      href: `tel:${site.phone.replace(/[^\d+]/g, "")}`,
      Icon: Phone,
    },
    {
      label: "Location",
      value: site.location,
      href: null,
      Icon: MapPin,
    },
  ];

  return (
    <>
      <Section>
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Contact
              </p>
              <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-.04em] text-foreground sm:text-5xl">
                Let’s start your project.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg">
                WhatsApp is the easiest way to reach us. Tell us what you need, and we’ll guide you from there.
              </p>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-[#25D366] px-7 py-4 text-base font-semibold text-white shadow-[0_16px_40px_rgba(37,211,102,0.3)] transition hover:-translate-y-0.5 hover:bg-[#20bd5a]"
              >
                <WhatsAppIcon size={22} />
                Chat with us on WhatsApp
                <ArrowRight size={18} aria-hidden="true" />
              </a>

              {serviceName ? (
                <p className="mt-5 text-sm text-muted">
                  Enquiry about:{" "}
                  <span className="font-semibold text-foreground">{serviceName}</span>
                </p>
              ) : null}
            </div>

            <div className="surface p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                How it works
              </p>
              <ol className="mt-6 space-y-6">
                {steps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/[0.08] text-sm font-bold text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h2 className="text-base font-semibold text-foreground">{step.title}</h2>
                      <p className="mt-1 text-sm leading-6 text-muted">{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <div className="grid gap-4 sm:grid-cols-3">
            {contactCards.map(({ label, value, href, Icon }) => {
              const content = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-accent/15 bg-accent/[0.07] text-accent transition duration-300 group-hover:border-accent/40">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                      {label}
                    </span>
                    <span className="mt-1 block break-words text-sm font-medium text-foreground">
                      {value}
                    </span>
                  </span>
                  {href ? (
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="ml-auto shrink-0 text-foreground/30 transition group-hover:text-accent"
                    />
                  ) : null}
                </>
              );

              return href ? (
                <a
                  key={label}
                  href={href}
                  className="group surface flex items-center gap-4 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-accent/30"
                >
                  {content}
                </a>
              ) : (
                <div key={label} className="surface flex items-center gap-4 p-5">
                  {content}
                </div>
              );
            })}
          </div>
        </Container>
      </Section>
    </>
  );
}