// All site copy lives here. Components read from this file and never hard-code text.
// Placeholder values marked TODO until Priyanshi's real content is in.

export const site = {
  name: "Priyanshi Jain",
  shortName: "Priyanshi",
  role: ["TODO", "ROLE"], // two lines in the hero, e.g. ["PRODUCT", "DESIGNER"]
  creatingSince: 2020, // TODO
  email: "hello@example.com", // TODO
  photo: { src: "/priyanshi.jpg", alt: "Portrait of Priyanshi Jain" },
  seo: {
    title: "Priyanshi Jain — Portfolio",
    description: "TODO: one-line description of Priyanshi and her work.",
  },
  socials: [] as { label: string; href: string }[], // TODO
  nav: {
    links: [
      { label: "Home", href: "/#hero-section" },
      { label: "About Me", href: "/#bio-section" },
      { label: "Services", href: "/#services" },
      { label: "Works", href: "/#work-section" },
      { label: "Contact", href: "/#contact" },
    ],
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  footer: {
    tagline: "TODO: a short, bold tagline.",
    quickLinksLabel: "/Quick links",
    contactLabel: "/Contact",
    wordmark: "PRIYANSHI",
    copyright: `© ${new Date().getFullYear()} Priyanshi Jain`,
    backToTop: "Back to top",
  },
} as const;

export type Site = typeof site;
