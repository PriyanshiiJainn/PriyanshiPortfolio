// All site copy lives here. Components read from this file and never hard-code text.
// Placeholder values marked TODO until Priyanshi's real content is in.

export const site = {
  name: "Priyanshi Jain",
  shortName: "Priyanshi",
  role: ["TODO", "ROLE"], // two lines in the hero, e.g. ["PRODUCT", "DESIGNER"]
  email: "hello@example.com", // TODO
  photo: { src: "/priyanshi.jpg", alt: "Portrait of Priyanshi Jain" },
  seo: {
    title: "Priyanshi Jain — Portfolio",
    description: "TODO: one-line description of Priyanshi and her work.",
  },
  socials: [] as { label: string; href: string }[], // TODO
  hero: {
    year: `©${new Date().getFullYear()}`,
    creatingSince: "/CREATING SINCE 2020", // TODO year
  },
  bio: {
    greeting: "Hey!",
    intro: "TODO: I'm Priyanshi, a [role] based in [city], currently working on [thing].",
    paragraphs: [
      "TODO: What you do and what you focus on, in one or two sentences.",
      "TODO: What you've built or shipped so far, and who it helped.",
    ],
    cta: { label: "Get Started", href: "/#contact" },
  },
  tagline:
    "TODO: One long sentence about how you work and what you care about, revealed word by word as the visitor scrolls down the page.",
  services: {
    heading: "Services",
    items: [
      { title: "TODO Service one", items: ["Sub-item", "Sub-item", "Sub-item"] },
      { title: "TODO Service two", items: ["Sub-item", "Sub-item", "Sub-item"] },
      { title: "TODO Service three", items: ["Sub-item", "Sub-item", "Sub-item"] },
      { title: "TODO Service four", items: ["Sub-item", "Sub-item", "Sub-item"] },
    ],
  },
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
