import Link from "next/link";
import {
  AppWindow,
  ArrowRight,
  Bot,
  Check,
  Code2,
  Globe,
  LayoutDashboard,
  LifeBuoy,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { Service } from "@/types";

// Icon names here must match the `icon` values in src/data/services.ts
const serviceIcons: Record<string, LucideIcon> = {
  Globe,
  AppWindow,
  LayoutDashboard,
  Code2,
  Bot,
  Workflow,
  LifeBuoy,
  Sparkles,
};

export function getServiceIcon(name: string): LucideIcon {
  return serviceIcons[name] ?? Sparkles;
}

export function ServiceCard({ service }: { service: Service }) {
  const Icon = getServiceIcon(service.icon);

  return (
    <article className="group flex h-full flex-col rounded-xl border border-border bg-bg-soft p-6 transition-colors hover:border-white/25 sm:p-7">
      <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-accent/20 bg-accent/10 text-accent">
        <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
      </span>

      <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
        {service.title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-muted">{service.description}</p>

      <div className="my-6 h-px bg-border" />

      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground/70">
        What&apos;s included
      </p>
      <ul className="mt-4 space-y-2.5">
        {service.deliverables.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 text-sm leading-6 text-foreground/80"
          >
            <Check size={15} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
            <span className="min-w-0">{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-7">
        <Link
          href={`/contact?service=${encodeURIComponent(service.title)}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-foreground"
        >
          Enquire about this service
          <ArrowRight
            size={15}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}