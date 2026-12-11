import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  GraduationCap,
  Globe,
  LayoutDashboard,
  MapPin,
  MoveUpRight,
  Wrench,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { site } from "@/config/site";

const services = [
  { title: "Websites", Icon: Globe, href: "/services" },
  { title: "Custom software", Icon: Code2, href: "/services" },
  { title: "Business systems", Icon: LayoutDashboard, href: "/services" },
  { title: "Technical support", Icon: Wrench, href: "/services" },
];

const heroCss = `
  @keyframes heroZoom {
    from { transform: scale(1.12); }
    to   { transform: scale(1); }
  }
  @keyframes heroRise {
    from { opacity: 0; transform: translateY(22px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes heroSlideIn {
    from { opacity: 0; transform: translateX(28px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes heroShine {
    from { background-position: 0% 50%; }
    to   { background-position: 200% 50%; }
  }
  @keyframes heroFloat {
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(-8px); }
  }
  @keyframes heroPulse {
    0%, 100% { opacity: 0.55; }
    50%      { opacity: 0.9; }
  }

  .hero-photo {
    animation: heroZoom 14s ease-out both;
    transform-origin: center;
  }
  .hero-rise {
    opacity: 0;
    animation: heroRise 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }
  .hero-card-in {
    opacity: 0;
    animation: heroSlideIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.35s forwards;
  }
  .hero-card-float {
    animation: heroFloat 7s ease-in-out infinite;
  }
  .hero-shine {
    background-image: linear-gradient(
      100deg,
      #67e8f9 0%,
      #22d3ee 25%,
      #a5b4fc 50%,
      #818cf8 70%,
      #22d3ee 100%
    );
    background-size: 200% auto;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: heroShine 6s linear infinite;
  }
  .hero-glow {
    animation: heroPulse 8s ease-in-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    .hero-photo,
    .hero-rise,
    .hero-card-in,
    .hero-card-float,
    .hero-shine,
    .hero-glow {
      animation: none !important;
      opacity: 1 !important;
      transform: none !important;
    }
  }
`;

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
      <style>{heroCss}</style>

      {/* Background: photo, lighter overlays, and two colour glows that tie the page together */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <div className="hero-photo absolute inset-0">
          <Image
            src="/website-background.jpeg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-linear-to-b from-bg/40 via-bg/55 to-bg/95" />
        <div className="absolute inset-0 bg-linear-to-r from-bg/80 via-bg/35 to-transparent" />
        <div
          className="hero-glow absolute -left-24 top-10 h-[30rem] w-[30rem] rounded-full blur-[110px]"
          style={{ background: "rgba(34, 211, 238, 0.28)" }}
        />
        <div
          className="hero-glow absolute -right-24 top-24 h-[28rem] w-[28rem] rounded-full blur-[120px]"
          style={{ background: "rgba(99, 102, 241, 0.26)", animationDelay: "-4s" }}
        />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_.9fr] lg:gap-12">
          <div>
            <p
              className="hero-rise mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-accent"
              style={{ animationDelay: "0.05s" }}
            >
              {site.name}
            </p>

            <h1
              className="hero-rise max-w-3xl text-[2.5rem] font-semibold leading-[1.08] tracking-[-.04em] text-foreground sm:text-5xl lg:text-[3.75rem]"
              style={{ animationDelay: "0.15s" }}
            >
              Software and websites that help your business{" "}
              <span className="hero-shine">run better.</span>
            </h1>

            <p
              className="hero-rise mt-6 max-w-xl text-base leading-8 text-foreground/75 sm:text-lg"
              style={{ animationDelay: "0.3s" }}
            >
              We design and build websites, custom software and business systems around how your team
              actually works.
            </p>

            <div
              className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "0.45s" }}
            >
              <Link href="/contact" className="btn-primary group min-h-14 px-6">
                Start a project
                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <Link href="/products" className="btn-secondary min-h-14 px-6">
                See our products
                <MoveUpRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div
              className="hero-rise mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-sm text-foreground/70"
              style={{ animationDelay: "0.6s" }}
            >
              <span className="inline-flex items-center gap-2">
                <MapPin size={16} aria-hidden="true" className="text-accent" />
                {site.location}
              </span>
              <span>Websites, software and support</span>
            </div>
          </div>

          <div className="hero-card-in">
            <div className="hero-card-float surface p-6 backdrop-blur-md sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Featured product
              </p>

              <div className="mt-5 flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                  <GraduationCap size={22} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-xl font-semibold text-foreground">PDT Shule</h2>
                  <span className="mt-1 inline-block rounded-full border border-accent-2/30 bg-accent-2/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-200">
                    In development
                  </span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-7 text-foreground/75">
                School management for Kenyan schools, with students, classes, attendance, marks and report
                cards in one place.
              </p>

              <Link
                href="/products"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:text-foreground"
              >
                View product <ArrowRight size={14} aria-hidden="true" />
              </Link>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {services.map(({ title, Icon, href }) => (
                  <Link
                    key={title}
                    href={href}
                    className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-foreground/90 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent/[0.06] hover:text-foreground"
                  >
                    <Icon
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-accent transition-transform duration-300 group-hover:scale-110"
                    />
                    {title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}