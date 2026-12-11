import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "website-design-development",
    title: "Website Design & Development",
    description:
      "Professional, responsive websites for businesses, institutions and organisations that need a clear online presence.",
    problems: [
      "Outdated or incomplete websites that do not represent the organisation well",
      "No clear place for services, contact details or product information",
      "Sites that are difficult to use on phones",
    ],
    applications: [
      "Business and company websites",
      "Institutional and school websites",
      "Landing pages for products and services",
    ],
    deliverables: [
      "Responsive design for phones, tablets and desktops",
      "Pages for services, products and contact details",
      "Basic search engine setup: titles, descriptions and sitemap",
      "Contact forms",
      "Launch and handover",
    ],
    icon: "Globe",
  },
  {
    slug: "custom-web-applications",
    title: "Custom Web Applications",
    description:
      "Purpose-built web applications designed around specific business needs and workflows.",
    problems: [
      "Manual processes that do not scale",
      "Generic tools that do not match how the team actually works",
      "Important workflows spread across spreadsheets and messaging apps",
    ],
    applications: [
      "Internal operations tools",
      "Client or staff portals",
      "Workflow-specific web systems",
    ],
    deliverables: [
      "Requirements and workflow planning",
      "Interfaces built around how your team works",
      "Secure user accounts and access roles",
      "Database design",
      "Testing, launch and handover",
    ],
    icon: "AppWindow",
  },
  {
    slug: "business-management-systems",
    title: "Business Management Systems",
    description:
      "Digital systems that help organisations manage operations, records and day-to-day processes.",
    problems: [
      "Records stored in disconnected files and notebooks",
      "Limited visibility into operations and reporting",
      "Difficulty coordinating staff around shared information",
    ],
    applications: [
      "School management systems",
      "Inventory and records systems",
      "Operations dashboards",
    ],
    deliverables: [
      "Records and operations in one system",
      "Role-based access for staff",
      "Reports and dashboards",
      "Data organised for daily use",
      "User guidance and handover",
    ],
    icon: "LayoutDashboard",
  },
  {
    slug: "software-development",
    title: "Software Development",
    description:
      "Custom software solutions developed to solve clearly defined real-world problems.",
    problems: [
      "No existing tool fits the problem well enough",
      "Specialised processes that need dedicated software",
      "Need for a maintainable product foundation",
    ],
    applications: [
      "Product prototypes and MVPs",
      "Custom tools for organisations",
      "Feature development for existing products",
    ],
    deliverables: [
      "Scoping and planning",
      "Design and development",
      "Testing",
      "Deployment",
      "Documentation",
    ],
    icon: "Code2",
  },
  {
    slug: "automation-integration",
    title: "Business Process Automation",
    description:
      "Connecting systems and reducing repetitive manual processes so teams spend less time on routine work.",
    problems: [
      "Repetitive tasks that consume staff time",
      "Information copied between systems by hand",
      "Delayed updates and notifications",
    ],
    applications: [
      "Data syncing between tools",
      "Scheduled reports and alerts",
      "Workflow automation for routine operations",
    ],
    deliverables: [
      "Mapping of repetitive manual tasks",
      "Connections between systems",
      "Scheduled reports and data syncing",
      "Notifications for key events",
      "Post-launch checks",
    ],
    icon: "Workflow",
  },
  {
    slug: "ai-solutions",
    title: "AI-Powered Solutions",
    description:
      "Practical AI-powered tools and integrations where they provide genuine value to users and teams.",
    problems: [
      "Repetitive knowledge work that could benefit from assisted workflows",
      "Need for clearer explanations, drafting support or study tools",
      "Interest in AI features without unnecessary complexity",
    ],
    applications: [
      "AI-assisted learning tools",
      "Support and content assistance features",
      "AI integrations inside existing systems",
    ],
    deliverables: [
      "Assessment of where AI adds real value",
      "Integration of AI features into existing systems",
      "Practical tools for specific tasks",
      "Testing with real use cases",
      "Refinement after launch",
    ],
    icon: "Bot",
  },
  {
    slug: "technical-support-maintenance",
    title: "Technical Support & Maintenance",
    description:
      "Ongoing technical assistance, updates and maintenance so websites and systems remain dependable.",
    problems: [
      "Broken pages, forms or features after launch",
      "Systems that fall behind without regular updates",
      "No clear point of contact when technical issues appear",
    ],
    applications: [
      "Website and application maintenance",
      "Bug fixes and small improvements",
      "Ongoing technical support arrangements",
    ],
    deliverables: [
      "Fixes for issues as they arise",
      "Updates to keep your website or system current",
      "Backup guidance",
      "Ongoing technical assistance",
      "Small changes and improvements",
    ],
    icon: "LifeBuoy",
  },
];