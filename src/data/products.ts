import type { Product } from "@/types";

export const products: Product[] = [
  {
    slug: "pdt-shule",
    name: "PDT Shule",
    tagline: "School management for Kenyan educational institutions.",
    description:
      "PDT Shule is a school management platform designed for Kenyan schools. It helps institutions manage academic and administrative activities through one digital system.",
    problem:
      "Schools handle student records, assessments, attendance, timetables and communication across disconnected tools and paper processes. PDT Shule brings these workflows into a structured platform with role-based access and school-level data isolation.",
    features: [
      "Student profiles and academic records",
      "Class and stream management",
      "Attendance and class register workflows",
      "Marks entry and assessment tracking",
      "Academic reports and report generation",
      "Timetables and school announcements",
      "Teacher tools with role-based access",
      "Multi-school management from one platform",
      "Designed to support Kenyan school workflows including CBC and 8-4-4 contexts",
    ],
    benefits: [
      "Centralised student and academic information",
      "Clearer day-to-day administrative workflows",
      "Better visibility for teachers and school administrators",
      "Digital records that are easier to access and maintain",
    ],
    tech: [
      "React + Vite",
      "Supabase",
      "PostgreSQL",
      "Supabase Auth",
      "Row Level Security",
      "Supabase Edge Functions",
      "Vercel",
    ],
    status: "live",
    category: "Education Technology",
    logo: "/logo.jpeg",
    screenshots: ["/products/pdt-shule/showcase.png"],
    ctaLabel: "Visit PDT Shule",
    ctaUrl: "https://pdt-shule.vercel.app",
    featured: true,
  },
  {
    slug: "pdt-stock",
    name: "PDT Stock",
    tagline: "Inventory and stock management for businesses.",
    description:
      "PDT Stock is an inventory and stock management solution designed to help businesses organise and monitor stock operations.",
    problem:
      "Businesses need a clear view of what they hold, what is moving, and what needs attention. PDT Stock supports organised stock monitoring for day-to-day operations.",
    features: [
      "Stock and inventory organisation",
      "Monitoring of stock operations",
      "Business-focused inventory workflows",
      "Secure access to stock records",
    ],
    benefits: [
      "Clearer visibility into inventory",
      "More organised stock operations",
      "A practical digital alternative to fragmented record-keeping",
    ],
    tech: ["Web application", "Cloud-hosted"],
    status: "live",
    category: "Business Management Software",
    logo: "/logo.jpeg",
    screenshots: [],
    ctaLabel: "Visit PDT Stock",
    ctaUrl: "https://pdt-stock.vercel.app/login",
    featured: true,
  },
  {
    slug: "pdt-study",
    name: "PDT Study",
    tagline: "AI-assisted learning tools for students.",
    description:
      "PDT Study is a digital study companion that supports students through AI-assisted learning and practical study tools.",
    problem:
      "Students often need clearer explanations, organised notes and realistic study structure. PDT Study brings these tools together in one platform.",
    features: [
      "AI tutor",
      "Subjects and topic learning",
      "Study notes",
      "Flashcards",
      "Quiz generation",
      "Study planning",
    ],
    benefits: [
      "Structured study support in one place",
      "AI-assisted explanations when students need them",
      "Tools for notes, revision and planning",
    ],
    tech: ["Web application", "AI-assisted learning"],
    status: "live",
    category: "Education Technology",
    logo: "/logo.jpeg",
    screenshots: [],
    ctaLabel: "Visit PDT Study",
    ctaUrl: "https://study.pdtsoftwares.co.ke",
    featured: true,
  },
  {
    slug: "pdt-ai",
    name: "PDT AI",
    tagline: "An offline AI assistant for your device.",
    description:
      "PDT AI is an offline AI assistant project exploring AI chat functionality without requiring a continuous internet connection for model inference.",
    problem:
      "Many AI assistants depend on always-on connectivity. PDT AI explores a device-centred approach where conversations can continue without relying on a continuous internet connection for inference.",
    features: [
      "AI chat on the user’s own device",
      "Designed to work without continuous internet for model inference",
      "Focused exploration of offline assistant workflows",
    ],
    benefits: [
      "A clearer path toward offline AI assistance",
      "Reduced dependence on always-online inference",
      "A foundation for private, device-centred AI use",
    ],
    tech: ["On-device AI exploration"],
    status: "planned",
    category: "Artificial Intelligence",
    logo: "/logo.jpeg",
    screenshots: [],
    ctaLabel: "Coming soon",
    ctaUrl: "",
    featured: true,
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
