# Priyanshi Jain — Portfolio

Personal portfolio with Priyanshi Jain's own name and content. Layout restyled 2026-12-29 after a screenshot Priyanshi shared (Aanya Kumari's portfolio): narrow column, tab nav, soft grey hero card. It replaced the rakshity.me-style layout (last commit with it: `457b99b`); the older Framer-style version is on branch `backup/framer-hybrid`. Photo: `public/pfp.jpg` (old one: `public/priyanshi.jpg`, unused).

## Status
Single page, in order: Header (wordmark, Resume, sticky tab nav, theme toggle), Hero card + topic chips, About (headline + bio), Experience (accordion), Projects, Skills, Achievements, Volunteering, Connect, closing CTA + footer, "Book a call" bottom sheet. Content comes from the resume (`public/resume.pdf`, added 2026-12-26). Location and college info are left off the page on purpose (Priyanshi, 2026-12-26).

## Tech stack
| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) + TypeScript, static |
| Styling | Tailwind CSS v4, tokens in `@theme` in `src/app/globals.css` |
| Font | Inter via `next/font/google` (Priyanshi's choice, 2026-12-29) |
| Content | `src/content/site.ts` |
| Booking | `site.bookingUrl` (Cal.com/Calendly) shown in an iframe sheet; empty → button opens email |
| Deploy | Firebase Hosting, free Spark plan: `npm run build` writes `out/`, then `npx firebase-tools deploy --only hosting`. Images are not resized at build, so keep `public/` images about 2-3x their display size |

## Guardrails
1. **Match the layout and feel, not the assets.** All text, names, projects and images are Priyanshi's. No copied images, icons or copy from the reference.
2. **Inter only**, via `--font-sans`.
3. **All content lives in `src/content/site.ts`.** Components never hard-code copy.
4. **Mobile-first.** No horizontal scroll; check at 375px, 768px, 1440px. Breakpoint `md` = 721px.
5. **Respect `prefers-reduced-motion`.**
6. **Performance:** `next/image`, Lighthouse 95+.
7. **Minimal token use:** no subagents; verify with `npm run build` + a quick visual check; edit section by section.
8. **No fabricated testimonials or stats.**

## Layout
- Column: `max-w-[680px]`, plain page background, 20px side padding. Base text 15px / 1.6, bio 16px / 1.7.
- Header: wordmark 26px/600 and Resume button; sticky nav row below, active tab underlined, round theme toggle at the right.
- Hero card: `surface-2`, 1px `line` border, radius 12; 88px avatar, uppercase eyebrow, name 32px/500, typewriter role with pause button, solid + outline buttons; a tilted line icon on two corners. Topic chips under it.
- Section title: 22px/500, no rules; 64px between sections. Cards share the hero card's fill, border and radius.
- Buttons (`Pill`): solid or `outline`, 42px (36px `small`), radius 8, rolling-letter hover.
- Projects: featured project full width, the rest in two columns; image on top, text below.
- Theme toggle: moon and sun with small faces, one full spin per click.

## Colors
`ink #171717`, `mut #666666`, `mut-2 #2f2f34`, `mut-3 #3d3d42`, `mut-4 #8a8a92`, `line #dedede`, `line-2 #e4e4e7`, `surface-2 #f5f5f5`, `surface-3 #ececec`, `live #2da44e`.

Dark theme (added 2026-12-29): `html[data-theme="dark"]` in `globals.css` overrides the same tokens; light is always the default and the choice is saved in `localStorage`. Use tokens, not fixed colours (text on `bg-ink` is `text-surface`); `dark:` works for one-offs.

## Files
```
src/app/            layout.tsx, page.tsx, globals.css
src/components/
  sections/         Header, Hero, About, Connect, Experience, Projects, Skills, Closing
  ui/               ThemeToggle, RoleLine, lineIcon, skillIcon, Pill, Chip (+LinkChip, SectionTitle), Booking (provider, sheet, BookButton), Typewriter, RollingText
src/content/site.ts
```

## Content still needed
A link for Fleck.
