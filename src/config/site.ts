export const site = {
  name: "PDT Softwares",
  legalName: "PDT Softwares",
  parentBrand: "Peter Dekko Tech Tricks",
  shortName: "PDT",
  author: "Peter Dekko",
  tagline: "Technology built to move businesses forward.",
  description:
    "PDT Softwares builds modern software, business systems and digital solutions designed to solve real-world problems for businesses, schools and organizations.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://pdtsoftwares.co.ke",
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
    github: "https://github.com/wemapeter44-ui",
    linkedin: "",
    x: "",
    youtube: "https://www.youtube.com/channel/UCKObhSKaZNEddfG2wy_tbMA",
  },
} as const;

export type Site = typeof site;
