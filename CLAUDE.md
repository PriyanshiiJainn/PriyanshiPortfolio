# Priyanshi Jain — Portfolio

Code replica of https://majd-portfolio.framer.website/ (built in Framer), rebuilt with Priyanshi Jain's own name and content. Photo: `pfp.jpg` (move to `public/priyanshi.jpg` during setup).

## Status
Phases 0–3 done (2026-11-21): design capture, setup, layout (Nav, Footer, Reveal, RevealText, Button, RollingText, Grain), home sections 1–4 (Hero, Bio + PhotoScroll flip, Tagline, Services). Works and Contact are still stubs. The sticky photo flip is desktop-only (≥1280px); below that the photo sits inline in the bio. Placeholder content in `site.ts` until real content arrives.

## Tech stack
| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) + TypeScript, static generation |
| Styling | Tailwind CSS v4 (design tokens via `@theme` in CSS) |
| Animation | Motion (formerly `framer-motion`) |
| Smooth scroll | Lenis |
| Font | Poppins via `next/font/google` (weights 300–800). The reference uses Archivo; Poppins chosen by Priyanshi. Poppins is wider, so big display sizes (hero, footer wordmark) run ~10–15% smaller than the reference values |
| Content | Typed file `src/content/site.ts` (+ `src/content/posts/*.mdx` if blog kept) |
| Contact | Reference has a form (Name, Email, Your Project). Start with Formspree/Web3Forms (no backend), `mailto:` fallback |
| Deploy | Vercel |

## Guardrails
1. **Match the layout and feel, not the assets.** Same structure, spacing and motion. All text, names, projects and testimonials are Priyanshi's. No Framer branding, no "Use for Free / More Templates" buttons, no copied images.
2. **Poppins only**, everywhere, via the `--font-sans` token.
3. **All content lives in `src/content/site.ts`.** Components never hard-code copy.
4. **Mobile-first.** No horizontal scroll; check at 375px, 768px, 1440px.
5. **Respect `prefers-reduced-motion`** for all animations.
6. **Performance:** use `next/image`, optimize the photo, target Lighthouse 95+.
7. **Minimal token use:**
   - One browser pass on the live reference site to capture design values (Phase 0); don't revisit it afterwards.
   - No subagents.
   - Verify each phase with `npm run build` and a quick visual check, not test suites.
   - Build section by section; don't regenerate whole files for small changes.
8. **No fabricated testimonials.** Use real ones or drop the section.

## Reference site structure
**Routes:** `/`, `/work`, `/work/[slug]` (4 projects), `/blog`, `/blog/[slug]` (2 posts).

**Nav:** fixed floating dark pill (top center, ~#111, radius 8–12px): name on the left, "•••" hamburger on the right that opens a dropdown of links (Home, About Me, Services, Works, Contact).

**Home, top to bottom:**
1. Hero (`#hero-section`, 100vh): huge all-caps 2-line role title centered, two decorative 3D icons (sparkle, lightning) beside it, "©2026" bottom-left, "/CREATING SINCE 20XX" bottom-right.
2. Bio (`#bio-section`, 100vh): "Hey!" + short intro bottom-left (gap 260px between), 2 paragraphs + "Get Started" arrow button bottom-right. **Signature effect:** the photo (400×456, ~radius 16) sits at the bottom of the hero, is `position: sticky`, and does a 3D Y-axis flip (front/back faces) as it scrolls down into the center of the bio section.
3. Quote/tagline (1350px tall, sticky 900px inner): one centered 40px sentence; words go from faded to full black one by one, tied to scroll.
4. Services (`#services`): "Services" heading, 4 rows (120px tall, full width): title 28px left, 3 sub-items right separated by 4px dots.
5. Featured Projects: heading left + "View All Work" button right; 2-col grid, image 582×401 radius 20, then name + one-liner below.
6. Testimonials: 4-col grid of dark (#111) cards 283×340 radius 20. Front shows a client logo; hover flips the card to show the quote + avatar (50px round) + name/role.
7. Thoughts: 3-col grid: 2 post cards (image, date, title, blurb, 460 tall, radius 20) + 1 "All posts" CTA card.
8. Contact (`#contact`): "Let's talk." + description + 4 social icons (40px) left; dark form card right (500px wide, #111, radius 16, pad 16, inputs radius 12).
9. Footer (dark #111, pad 120/0/300): big tagline left, "/Quick links" and "/Contact" columns, giant name wordmark (≈29vw, weight 700) across the bottom.
- Floating "Use for Free / More Templates / Made in Framer" buttons are Framer chrome: **drop them**.

## Design tokens (captured at 1440px)
**Colors**
| Token | Value | Use |
|---|---|---|
| `bg` | `#FAF7F3` | page background (warm off-white) + subtle grain overlay |
| `ink` | `#111111` | text, dark cards, nav, footer |
| `ink-muted` | `rgba(17,17,17,.5)` | secondary text, testimonial roles |
| `line` | `rgba(0,0,0,.1)` | dividers, borders |
| `on-dark` | `#FAF7F3` | text on dark surfaces |
| `on-dark-line` | `rgba(250,247,243,.1)` | borders on dark |

**Type** (sizes measured on Archivo in the reference; adjust for Poppins; letter-spacing is about -2% to -4% everywhere)
| Role | Size / weight / line-height / tracking |
|---|---|
| Hero title | 46px mobile → ~200px desktop, 800, 0.9, -0.02em, uppercase |
| Footer wordmark | ~29vw, 700, 0.9, -0.02em |
| Section H2 | 46px, 600, 1.0, -0.02em |
| Quote | 40px, 400, 1.2, -0.02em |
| Card title | 28px, 500, 1.2, -0.02em |
| Footer tagline | 48px, 600, 1.0, -0.02em |
| Intro / lead | 22px, 600, 1.4, -0.04em |
| Footer col label | 22px, 500, 1.2 |
| Body | 18px, 400, 1.4, -0.04em |
| Small / meta | 16px, 300–500, 1.4, -0.04em |

**Layout**
- Container max width 1180px, centered. Breakpoints: mobile < 810px, tablet 810–1279px, desktop ≥ 1280px.
- Section top padding 120px; heading → content gap 60px; card grid gap 16px; form field gap 20px.
- Radii: cards/images 20px, form 16px, inputs 12px, nav 8–12px, avatars full.

**Motion**
- Smooth scroll: Lenis (the reference uses it).
- Default reveal: blur(10px) + opacity 0 + slight translateY → blur(0) opacity 1, staggered **per word** on headings.
- Tagline: per-word opacity tied to scroll progress (sticky section).
- Avatar: sticky + rotateY flip tied to scroll (hero → bio).
- Testimonial cards: rotateY 180° flip on hover (tap on mobile).
- Buttons: "rolling text" hover (label slides up, a copy slides in from below).
- Footer: revealed underneath content as you reach the end.

## Folder structure
```
src/
  app/            layout.tsx, page.tsx, work/, blog/
  components/     sections/ (Hero, Intro, Tagline, Services, Projects, Testimonials, Thoughts, Contact)
                  ui/ (Button, Reveal, Card, Nav, Footer)
  content/        site.ts, posts/*.mdx
public/           priyanshi.jpg
```

## Build phases (user reviews after each)
| # | Phase | Output |
|---|---|---|
| 0 | Capture design: desktop + mobile screenshots of the reference, read its CSS | Fill "Design tokens" above |
| 1 | Set up: Next.js, Tailwind, Poppins, Lenis, folder structure | Runs locally |
| 2 | Layout: Nav, Footer, shared `Reveal` fade-in-on-scroll component | |
| 3 | Home sections 1–4: Hero, Intro, Tagline, Services | |
| 4 | Home sections 5–8: Projects, Testimonials, Thoughts, Contact | |
| 5 | `/work` list + `/work/[slug]` detail pages | |
| 6 | `/blog` list + post pages (MDX), or remove blog | |
| 7 | Polish: animations, mobile, SEO/OG images, favicon, deploy to Vercel | Live URL |

## Content (Priyanshi Jain)
- **Name:** Priyanshi Jain
- **Role:** _TBD_
- **Bio / city / started year:** _TBD_
- **Services (4 × 3):** _TBD (or draft from role)_
- **Projects (2–4, name, one-liner, link, image):** _TBD_
- **Testimonials:** _TBD (real only, else drop section)_
- **Blog:** _TBD (keep with own posts, or remove)_
- **Email / socials:** _TBD_
- **Theme:** _TBD (match reference exactly, or custom accent color)_

## Open questions
All items marked _TBD_ in "Content" above.
