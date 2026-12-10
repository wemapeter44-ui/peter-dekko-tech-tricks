export type ProductStatus = "live" | "beta" | "in-development" | "planned";

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  problem: string;
  features: string[];
  benefits?: string[];
  tech: string[];
  status: ProductStatus;
  category?: string;
  screenshots?: string[];
  demoUrl?: string;
  ctaLabel: string;
  ctaUrl: string;
  featured?: boolean;
  logo?: string;
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  tech: string[];
  screenshots?: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  cover?: string;
  category?: string;
};

export type Service = {
  slug: string;
  title: string;
  description: string;
  problems: string[];
  applications: string[];
  deliverables: string[];
  icon: string;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  tags: string[];
  content: string;
  featured?: boolean;
  cover?: string;
};
