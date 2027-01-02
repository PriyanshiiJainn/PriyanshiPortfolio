// All site copy lives here. Components read from this file and never hard-code text.
// Source: Priyanshi's resume (public/resume.pdf). Values marked TODO are still missing.

/** A line of text where some parts are highlighted: plain strings, underlined terms, or terms with a hover preview. */
export type Rich = (
  | string
  | { u: string } // underlined emphasis
  | { label: string; href: string; note?: string; image?: string } // project with hover preview card
)[];

export type Link = { label: string; href: string };

/** One row in Experience or Volunteering. Rows with no bullets, groups or links don't expand. */
export type Entry = {
  company: string;
  logo?: string; // square image, shown in a circle; without one the badge shows the first letter
  logoInset?: boolean; // the logo reaches its edges: shrink it so the circle does not cut it
  role: string;
  location?: string;
  period?: string;
  summary?: string;
  bullets: string[];
  groups: { label: string; items: string[] }[];
  links: Link[];
};

/** A number shown in place of a screenshot. `share` (0 to 1) draws a bar. */
export type Stat = { label: string; value: string; share?: number };

export type Project = {
  name: string;
  status?: "live" | "building" | "ended";
  description: string;
  bullets?: string[];
  tags: string[];
  href?: string;
  linkLabel?: string;
  image?: string;
  imageRatio?: number; // the image's width / height, so it is never cropped; 16 / 10 when left out
  stats?: Stat[];
};

export const site = {
  name: "Priyanshi Jain",
  // Typed out one by one under the name.
  roles: ["AI Full Stack Engineer", "Indie Developer", "Game Developer"],
  email: "jainpriyanshi044@gmail.com",
  // Cal.com / Calendly link. Opens in the "Book a call" sheet. Leave "" to make the button email instead.
  bookingUrl: "https://cal.com/priyanshi-jain",
  bookingSubject: "Book a call",
  photo: { src: "/pfp.jpg", alt: "Priyanshi Jain" },
  // Wide image at the top of the page (shown in grayscale). Leave undefined to show Yuzen the kitten.
  banner: undefined as string | undefined, // TODO e.g. "/banner.jpg"
  seo: {
    title: "Priyanshi Jain | AI Full Stack Developer",
    description:
      "Priyanshi Jain is an AI full stack developer building web apps, realtime systems and AI tools with Next.js, Node.js and PostgreSQL.",
  },

  nav: [
    { label: "Home", href: "#hero" },
    { label: "Experience", href: "#experience" },
    { label: "Connect", href: "#connect" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
  ] as Link[],
  themeToggleLabel: "Dark mode",

  hero: {
    bookLabel: "Book a call",
    emailLabel: "Send an email",
    // Built copy of the cute-uzen project. See CLAUDE.md for how to refresh it.
    kitten: {
      src: "/yuzen/index.html",
      title: "Yuzen, a black kitten in a flower meadow",
      // Yuzen sitting in the meadow, shown until the live one (or a phone's recording) is ready.
      stills: { day: "/banner/yuzen-still-day.webp", night: "/banner/yuzen-still-night.webp" },
      // Recordings for phones and tablets: `-phone` or `-wide`, then `-day` or `-night`, as .mp4 and its first frame as .webp.
      loops: "/banner/yuzen",
    },
  },

  about: {
    heading: "About",
    facts: [
      [
        { u: "AI Full Stack Developer" },
        " leading web development at LOSC.",
      ],
      [
        "Summer interned at an AI startup, Aiforge Tech (FINN), and got retained to continue, the ",
        { u: "only one from a cohort of 12" },
        " to receive this opportunity. Built authentication, MCP and Tele-CRM, and moved ",
        { u: "54K+ contacts" },
        " from the browser to a shared backend.",
      ],
      [
        "I've built ",
        { label: "PebbleLog", href: "https://priyanshiijainn.github.io/pebblelog/", note: "(desktop to-do widget)", image: "/projects/pebblelog.webp" },
        ", ",
        { label: "Crimps", href: "https://chromewebstore.google.com/detail/fdmpkamjbcmnngiinacfgpamkcepfejn", note: "(Chrome extension)", image: "/projects/crimps.webp" },
        " and ",
        { label: "Fleck", href: "#projects", note: "(peer-to-peer live streaming)", image: "/projects/fleck-stats.webp" },
        ".",
      ],
    ] as Rich[],
  },

  connect: {
    heading: "Connect",
    links: [
      { label: "Resume", href: "/resume.pdf" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/priyanshiijainn/" },
      { label: "GitHub", href: "https://github.com/priyanshiijainn" },
      { label: "X", href: "https://x.com/prii_jainn" },
      { label: "Codeforces", href: "https://codeforces.com/profile/shamrocks" },
    ] as Link[],
  },

  experience: {
    heading: "Experience",
    linksLabel: "Links",
    items: [
      {
        company: "Aiforge Tech Private Limited (FINN)",
        logo: "/logos/aiforge.webp",
        role: "Full Stack Engineering Intern",
        location: "Remote",
        period: "May 2026 - Oct 2026",
        summary: "Retained after the summer internship, the only one from a cohort of 12 interns to receive this opportunity.",
        bullets: [
          "Moved 54K+ contacts from browser storage to a shared backend by rebuilding the tele-CRM contacts system, improving load times and giving the whole team persistent data.",
          "Built authentication for the platform.",
          "Reduced slow manual QA by building an MCP integration that lets authenticated AI clients use platform features.",
          "Automated contact enrichment by combining HMAC-verified webhooks, Redis background jobs and polling fallbacks.",
        ],
        groups: [{ label: "Tech", items: ["Node.js", "Express", "PostgreSQL", "Redis", "MCP", "Webhooks"] }],
        links: [],
      },
      {
        company: "LOSC",
        logo: "/logos/losc-optica.webp",
        logoInset: true,
        role: "Web Development Lead",
        period: "Jan 2026 - Present",
        summary: "Leading the team behind a full-stack CMS that lets non-technical users manage content on their own.",
        bullets: [
          "Secured the backend with role-based access and validated inputs by building REST APIs with NextAuth and Zod.",
          "Made queries efficient and environments consistent by using Prisma ORM over MySQL in a Dockerized setup.",
          "Led the team by planning and delegating work and aligning the project with its stack requirements.",
        ],
        groups: [{ label: "Tech", items: ["Next.js", "NextAuth", "Zod", "Prisma", "MySQL", "Docker"] }],
        links: [],
      },
      {
        company: "TEDxLNMIIT",
        logo: "/logos/tedx.webp",
        role: "Front End Engineer",
        period: "Sep 2025 - Jan 2026",
        summary: "Developed the official event website with a responsive UI and GSAP and Three.js animations.",
        bullets: [
          "Matched Figma designs closely by implementing pixel-accurate, consistent components.",
          "Boosted page speed, SEO and crawlability by using Astro's static pre-rendering and minimal JavaScript output.",
        ],
        groups: [{ label: "Tech", items: ["Astro", "GSAP", "Three.js", "Figma"] }],
        links: [],
      },
    ] as Entry[],
  },

  projects: {
    heading: "Projects",
    items: [
      {
        name: "Fleck",
        description: "Live streaming where viewers on the same network share video segments peer-to-peer, cutting server bandwidth by 82% (19.2 to 3.5 Mb/s) with 16 simulated viewers.",
        bullets: [
          "Stall-free simulated playback with screens within 30 ms, by syncing viewers to one clock with server fallback.",
          "Tested on real devices across 3 networks: one phone got 81% of its video from peers, hash-checked by SHA-256.",
        ],
        tags: ["Next.js", "React", "hls.js", "WebRTC", "Node.js", "WebSockets", "Go", "FFmpeg", "Cloudflare Tunnel"],
        image: "/projects/fleck-stats.webp",
        imageRatio: 1879 / 876,
      },
      {
        name: "Wallet",
        status: "live",
        description: "A full-stack wallet that replicates core fintech workflows: on-ramp, off-ramp and P2P transfers.",
        bullets: [
          "Webhook-based architecture keeps transaction states reliable across asynchronous payment events.",
          "Balance management and transaction validation protect data integrity in fund transfers.",
        ],
        tags: ["React", "Express", "Node.js", "Tailwind CSS"],
        href: "https://priyanshi-jain-wallet.vercel.app/",
        image: "/projects/wallet.webp",
      },
      {
        name: "PebbleLog",
        status: "live",
        description: "A desktop to-do widget that sends your tasks straight to your AI agent. Built and sold.",
        tags: ["Desktop widget", "AI agents"],
        href: "https://priyanshiijainn.github.io/pebblelog/",
        image: "/projects/pebblelog.webp",
      },
      {
        name: "Crimps",
        status: "live",
        description: "A Chrome extension that saves key lines from AI chats, web pages and PDFs for later.",
        tags: ["Chrome extension"],
        href: "https://chromewebstore.google.com/detail/fdmpkamjbcmnngiinacfgpamkcepfejn",
        linkLabel: "Chrome Web Store",
        image: "/projects/crimps.webp",
      },
      {
        name: "Christmas Showdown",
        status: "live",
        description: "A browser-based 5v5 multiplayer 3D snowball game with 500+ visitors.",
        tags: ["Multiplayer", "3D", "Browser game"],
        href: "https://christmas-showdown.pages.dev/",
        linkLabel: "Play",
        image: "/projects/christmas-showdown.webp",
        imageRatio: 16 / 9,
      },
    ] as Project[],
    liveLabel: "Live",
    statusLabels: { live: "LIVE", building: "BUILDING", ended: "ENDED" },
    seeAll: { label: "See more on GitHub →", href: "https://github.com/priyanshiijainn" } as Link | undefined,
  },

  skills: {
    heading: "Skills",
    groups: [
      { label: "Languages", items: ["C", "C++", "Python", "JavaScript", "TypeScript"] },
      { label: "Frontend", items: ["React", "Next.js", "Astro", "Tailwind CSS", "Redux Toolkit", "GSAP", "Three.js"] },
      {
        label: "Backend",
        items: ["Node.js", "Express", "Prisma", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase", "NextAuth", "JWT"],
      },
      { label: "Tools", items: ["Git", "GitHub", "Docker", "Postman", "CI/CD", "Vercel", "Figma", "n8n"] },
      { label: "Soft skills", items: ["Leadership", "Team Coordination", "Communication", "Problem Solving"] },
    ],
  },

  achievements: {
    heading: "Achievements",
    facts: [
      [{ label: "Codeforces", href: "https://codeforces.com/profile/shamrocks" }, " rating of ", { u: "1025" }, "."],
      ["Built and sold ", { label: "PebbleLog", href: "https://priyanshiijainn.github.io/pebblelog/", image: "/projects/pebblelog.webp" }, "."],
      ["Launched ", { label: "Christmas Showdown", href: "https://christmas-showdown.pages.dev/", image: "/projects/christmas-showdown.webp" }, ", a multiplayer game with ", { u: "500+ visitors" }, "."],
    ] as Rich[],
  },

  volunteering: {
    heading: "Volunteering",
    items: [
      {
        company: "BloodConnect",
        logo: "/logos/bloodconnect.webp",
        logoInset: true,
        role: "Camp Executive",
        bullets: [
          "Organized blood donation camps by coordinating with blood banks, hospitals, donors and organizers.",
          "Trained and guided a team of 15 volunteers, taking on operational responsibility in real-world settings.",
        ],
        groups: [],
        links: [{ label: "Certificate", href: "/bloodconnect-certificate.pdf" }],
      },
    ] as Entry[],
  },

  cta: {
    lead: "If you are still here,",
    strong: "book a free call.",
    button: "Book a free call",
  },

  footer: {
    credit: "Designed and developed by",
    line: `© ${new Date().getFullYear()}. Built in the open.`,
  },

  sheet: {
    title: "Book a free call",
    loading: "Loading calendar…",
    open: "Open booking page ↗",
    close: "Close",
  },
} as const;

export type Site = typeof site;
