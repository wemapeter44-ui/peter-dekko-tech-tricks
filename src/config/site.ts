export const site = {
  name: "PDT Softwares",
  legalName: "PDT Softwares",
  parentBrand: "Peter Dekko Tech Tricks",
  shortName: "PDT",
  author: "Peter Dekko",
  tagline: "Technology built to move businesses forward.",
  description:
    "PDT Softwares builds modern software, business systems and digital solutions designed to solve real-world problems for businesses, schools and organizations.",
  // Server-side only (no NEXT_PUBLIC_ prefix). Falls back to the live domain.
  url: process.env.SITE_URL ?? "https://www.pdtsoftwares.co.ke",
  email: "wemapeter44@gmail.com",
  phone: "0141602158",
  location: "Mombasa, Kenya",
  nav: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Tech Hub", href: "/tech-hub" },
    { label: "Contact", href: "/contact" },
  ],
  socials: {
    facebook: "https://www.facebook.com/peter.wema.965",
    github: "https://github.com/wemapeter44-ui",
    linkedin: "",
    x: "",
    youtube: "https://www.youtube.com/channel/UCKObhSKaZNEddfG2wy_tbMA",
  },
} as const;

export type Site = typeof site;