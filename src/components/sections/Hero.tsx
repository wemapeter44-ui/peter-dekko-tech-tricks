import Link from "next/link";
import { ArrowRight, GraduationCap, Globe, Code2, LayoutDashboard, MapPin, MoveUpRight, Wrench } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { site } from "@/config/site";

const services = [
  { title: "Websites", Icon: Globe, href: "/services" },
  { title: "Custom software", Icon: Code2, href: "/services" },
  { title: "Business systems", Icon: LayoutDashboard, href: "/services" },
  { title: "Technical support", Icon: Wrench, href: "/services" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute -right-32 top-0 h-[30rem] w-[30rem] rounded-full bg-cyan-400/10 blur-[130px]" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_.9fr] lg:gap-12">
          <div>
            <p className="mb-6 text-xs font-semibold uppercase tracking-[.2em] text-cyan-200">
              {site.name ?? "Peter Dekko Tech Tricks"}
            </p>

            <h1 className="max-w-3xl text-[2.5rem] font-semibold leading-[1.08] tracking-[-.04em] text-white sm:text-5xl lg:text-[3.75rem]">
              Software and websites that help your business <span className="gradient-text">run better.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              We design and build websites, custom software and business systems around how your team actually works.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-primary group min-h-14 px-6">
                Start a project
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/products" className="btn-secondary min-h-14 px-6">
                See our products
                <MoveUpRight size={16} />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2">
                <MapPin size={16} className="text-cyan-300" />
                {site.location}
              </span>
              <span>Websites, software and support</span>
            </div>
          </div>

          <div className="surface p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-cyan-200">Featured product</p>

            <div className="mt-5 flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[.06] text-cyan-200">
                <GraduationCap size={22} />
              </span>
              <div>
                <h2 className="text-xl font-semibold text-white">PDT Shule</h2>
                <span className="mt-1 inline-block rounded-full border border-amber-300/20 bg-amber-300/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
                  In development
                </span>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-slate-300">
              School management for Kenyan schools, with students, classes, attendance, marks and report cards in one place.
            </p>

            <Link href="/products" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 hover:text-white">
              View product <ArrowRight size={14} />
            </Link>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {services.map(({ title, Icon, href }) => (
                <Link
                  key={title}
                  href={href}
                  className="flex items-center gap-3 rounded-xl border border-white/[.07] bg-white/[.03] px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-200/30 hover:text-white"
                >
                  <Icon size={16} className="shrink-0 text-cyan-200" />
                  {title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}