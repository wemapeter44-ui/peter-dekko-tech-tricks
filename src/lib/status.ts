import type { ProductStatus } from "@/types";

export const productStatusStyles: Record<
  ProductStatus,
  { label: string; className: string }
> = {
  live: {
    label: "Available",
    className: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  },
  beta: {
    label: "Beta",
    className: "border-accent/30 bg-accent/10 text-accent",
  },
  "in-development": {
    label: "In development",
    className: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  },
  planned: {
    label: "Coming soon",
    className: "border-white/15 bg-white/5 text-foreground/70",
  },
};

// Only products people can actually use get a launch link
export function hasPublicApp(status: ProductStatus, url?: string) {
  return Boolean(url) && (status === "live" || status === "beta");
}