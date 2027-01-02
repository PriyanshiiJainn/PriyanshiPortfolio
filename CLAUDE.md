# Priyanshi Jain — Portfolio

Rebuild of the layout of https://rakshity.me with Priyanshi Jain's own name and content (rebuilt from scratch 2026-12-17; the earlier Framer-style version is saved on branch `backup/framer-hybrid`). Photo: `public/pfp.jpg` (old one: `public/priyanshi.jpg`, unused).

## Status
Single page done: Hero (banner + floating dock nav + profile), About, Connect, Experience (accordion), Projects, Skills, Achievements, Volunteering, closing CTA + footer, "Book a call" bottom sheet. Content comes from the resume (`public/resume.pdf`, added 2026-12-26). Location and college info are left off the page on purpose (Priyanshi, 2026-12-26).
Left out of the reference on purpose: GitHub Activity graph, globe section, sound toggle, custom cursor/banner canvas effect. Add later only if Priyanshi wants them.

## Tech stack
| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) + TypeScript, static |
| Styling | Tailwind CSS v4, tokens in `@theme` in `src/app/globals.css` |
| Font | Poppins via `next/font/google` (Priyanshi's choice; the reference uses system-ui/Geist) |
| Content | `src/content/site.ts` |
| Booking | `site.bookingUrl` (Cal.com/Calendly) shown in an iframe sheet; empty → button opens email |
| Deploy | Firebase Hosting, free Spark plan: `npm run build` writes `out/`, then `npx firebase-tools deploy --only hosting --project priyanshi-jain`. `firebase.json` sends `no-cache` for everything but `/_next/static` and the recordings of Yuzen, so a deploy shows at once. Videos must stay cacheable: Firebase ignores range requests on `no-cache` files, and iPhones need those to play video. Images are not resized at build, so keep `public/` images about 2-3x their display size |

## Guardrails
1. **Match the layout and feel, not the assets.** All text, names, projects and images are Priyanshi's. No copied images or copy from rakshity.me.
2. **Poppins only**, via `--font-sans`.
3. **All content lives in `src/content/site.ts`.** Components never hard-code copy.
4. **Mobile-first.** No horizontal scroll; check at 375px, 768px, 1440px. Breakpoint `md` = 721px (reference switches at 720px).
5. **Respect `prefers-reduced-motion`.**
6. **Performance:** `next/image`, Lighthouse 95+.
7. **Minimal token use:** no subagents; verify with `npm run build` + a quick visual check; edit section by section.
8. **No fabricated testimonials or stats.**

## Layout (from rakshity.me, captured at 1440px)
- Page: light grey `#f0f0f2` so the white column stands out (Priyanshi, 2026-12-30), with a 135° hatch (`#e0e0e4` 1px lines every 8px); body padding 28px 12px (12px 6px mobile).
- Column: `max-w-[860px]`, 1px `#e7e7e7` border, white fill. Base text 14px / 1.55.
- Side gutters: every section uses 18px on mobile and 26px from `md` up, so titles and content share one left edge (2026-12-30).
- Section title: 21px / 400, padding 14px and the gutter, rule above and below.
- Hero: 230px dark banner (`#222`, grayscale image or Yuzen) with the dock floating over it; profile row: 92px avatar card (radius 14, pad 4), name 28px/500, typewriter roles 16px muted, two pills.
- Dock: white pill 14px from the top, no photo in it (Priyanshi, 2026-12-30: it is already in the profile row), links 40px high (36 mobile) with equal padding around each word, so gaps are uniform, glass lens (`glass-lens`, neutral greys to match the bar, 32px high, sized to the word it is on) slides to the section in view; sliding light/dark switch at the end.
- Pills: `#0a0a0a`, radius 8, height 34 (42 big), 12px/500, rolling-letter hover.
- About: disc list 14.5px / 1.75, underlined terms; project names show a hover preview card (desktop).
- Experience: 40px round logo (initial without one; `logoInset` shrinks logos whose text reaches the edge), company 16px/500, mono dates 11.5px, role · location 13.5px muted; chevron toggles a panel with paragraph, bullets, mono labels, chips (pop-in) and link chips.
- Projects: rows, screenshot and text side by side (1.3 : 1, side alternating), 26px padding and gap (18px stacked on mobile). The dotted frame hugs the whole screenshot with 16px on every side (12px mobile), height from `imageRatio` (default 16/10), so nothing is cropped (Priyanshi, 2026-12-30); status dot (LIVE green / BUILDING ring), tags, "Live" pill.
- Skills: 150px mono uppercase label + chips per row, each with a coloured icon from `ui/skillIcon.tsx` (Simple Icons paths, keyed by skill name).
- Closing: centred 22px line with bold end, big "Book a free call" pill; footer credit 13px.

- Banner: Yuzen the kitten, full width with blurred edges (`blur-edges`), in place of the dot grid (Priyanshi, 2026-12-30: not in the footer). It looks up at dock tabs on hover, focus and click. `ui/Kitten.tsx` shows `public/yuzen/`, a built copy of `C:\projects\cute-uzen`, in an iframe, with its speech bubble and buttons hidden. Until it is ready, a sharp still of the cat in the same place (`public/banner/yuzen-still-{day,night}.webp`, a CSS background so it shows before any JavaScript) shows; the scene starts at once, never waiting for the page to finish loading, and the cat starts seated instead of walking in. Retake the stills if the cat or meadow changes: `node scripts/record-yuzen.mjs public/yuzen still`. Never lower the live scene's quality to gain speed (Priyanshi, 2027-01-02). Never edit the cute-uzen project for the portfolio. To refresh the copy, in PowerShell from cute-uzen: `npm run build -- --base /yuzen/ --outDir ../PriyanshiPortfolio/public/yuzen --emptyOutDir`, then from here: `node scripts/tune-yuzen.mjs` (lets the portfolio set the speed of the sky, loads without freezing the page, seats the cat).
- Phones and tablets (720px and under, or a touch screen) never load the live scene, which real phones could not run: `ui/KittenLoop.tsx` plays a 14s seamless recording (`public/banner/yuzen-{phone,wide}-{day,night}.mp4`, first frame as `.webp`). If the cat or meadow changes, re-record with `scripts/record-yuzen.mjs` (steps at its top). `DotField` stays still on touch screens (2026-12-30).
- Yuzen's sky follows the theme, not the clock (Priyanshi, 2026-12-30): day in light mode, night in dark, passing through evening on the switch (about 5s, `SKY_PACE` in `Kitten.tsx`; instant with reduced motion).

## Colors
`ink #0a0a0a`, `mut #737373`, `mut-2 #2f2f34`, `mut-3 #3d3d42`, `mut-4 #8a8a92`, `line #e7e7e7`, `line-2 #e4e4e7`, `surface-2 #fafafa`, `surface-3 #f4f4f5`, `shot #eef1f8`, `live #2da44e`.

Dark theme (added 2026-12-29, plain grey sliding switch in the dock, sun/moon on the knob, no spin (Priyanshi, 2026-12-30)): `html[data-theme="dark"]` in `globals.css` overrides the same tokens; light is always the default and the choice is saved in `localStorage`. Use tokens, not fixed colours (text on `bg-ink` is `text-surface`); `dark:` works for one-offs.

## Files
```
src/app/            layout.tsx, page.tsx, globals.css
src/components/
  sections/         Hero, About, Connect, Experience, Projects, Skills, Closing
  ui/               Dock, ThemeToggle, Pill, Chip (+LinkChip, SectionTitle), Booking (provider, sheet, BookButton), Typewriter, RollingText
src/content/site.ts
```

## Content still needed
Banner image, a link for Fleck.
