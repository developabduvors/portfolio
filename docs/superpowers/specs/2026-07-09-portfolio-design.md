# Portfolio Website — Design Spec

**Date:** 2026-07-09
**Owner:** Gayratov Abduvoris (abduvoris_dev)
**Status:** Approved by owner ("ha boshla")

## Goal

A 4-page personal portfolio for a full-stack developer, based on an approximate
Figma home-page design (dark theme). Deployed to Vercel.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- next-intl for i18n — route-based locales: `/uz`, `/ru`, `/en` (default: `uz`)
- No database, no CMS — all content lives in translation/message files and a
  typed `projects.ts` data module

## Pages

| Route | Content |
|---|---|
| `/[locale]` (Home) | Hero: name, "Full-Stack Developer" title, CTA buttons (View Projects, Contact). Skills strip. 3 featured project cards. Contact CTA section. |
| `/[locale]/about` | Short bio + skills grid (badges): HTML, CSS, JavaScript, TypeScript, React, Next.js, Supabase, Railway, Git, GitHub |
| `/[locale]/projects` | 3 project cards, each with screenshot, description, tech tags, "Live" link |
| `/[locale]/contact` | Contact links: GitHub, Telegram, LinkedIn, email. (Contact form → Telegram bot is v2, out of scope.) |

## Projects data

1. **Aidevix** — <https://aidevix.uz/> — online programming education platform
   (courses, video lessons, roadmap) in Uzbek. Built with Next.js.
2. **Eco Nur** — <https://www.econur.uz/> — carpet & upholstery cleaning
   service website (Tashkent): services, pricing, booking.
3. **OdontoHub** — <https://odontohub2.netlify.app/ru/menu> — platform for
   dentists.

Screenshots stored in `public/projects/*.png` (captured from live sites or
placeholder gradient if capture fails).

## Shared components

- `Header` — left: `abduvoris_dev` logo text; nav (Home, About, Projects,
  Contact); locale switcher (UZ/RU/EN); mobile burger menu
- `Footer` — copyright + social icons
- `ProjectCard` — image, title, description, tags, live link
- `SkillBadge` — tech name chip

## Design language

- Dark theme only. Background near `#0a0a0f`, elevated surfaces slightly
  lighter, one bright accent color used for CTAs/links/hover states.
- Modern sans-serif via `next/font` (self-hosted, no external requests).
- Smooth hover transitions; fully responsive (mobile-first).
- Header logo reads `abduvoris_dev` per owner request.

## Contact links

- GitHub: <https://github.com/developabduvors>
- Telegram: <https://t.me/abduvo>
- LinkedIn: <https://www.linkedin.com/in/abduvoris-gayratoc-0aa797410/>
- Email: muhammadmaqsudov54@gmail.com

## i18n

All UI strings in `messages/{uz,ru,en}.json`. Locale switcher preserves the
current path. `uz` is the default locale.

## Error handling

- Static site; only failure surface is a bad locale segment → next-intl 404.
- External project links open in new tabs with `rel="noopener noreferrer"`.

## Testing / verification

- `npm run build` must pass (type-check + static generation of all
  4 pages × 3 locales).
- Manual verification in browser: nav, locale switching, responsive layout.

## Out of scope (v2 ideas)

- Contact form posting to a Telegram bot
- Light theme toggle
- Blog
