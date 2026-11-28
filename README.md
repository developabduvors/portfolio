# Portfolio — Abduvoris

My personal portfolio website: projects, skills and a contact form. Available in Uzbek, English and Russian.

**Live:** https://abduvorisdev.vercel.app/uz

## Features

- Three languages (uz / en / ru) with `next-intl` and localized routes
- Projects page with screenshots and links
- Latest GitHub repositories pulled from the GitHub API
- Contact form handled by a Server Action and delivered to Telegram
- SEO: metadata, Open Graph image, sitemap and robots

## Tech stack

Next.js (App Router) · React · TypeScript · Tailwind CSS · next-intl · Playwright (screenshots)

## Getting started

```bash
git clone https://github.com/developabduvors/partfoliya.git
cd partfoliya
npm install
cp .env.example .env.local   # TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
```

Refresh project screenshots: `node scripts/screenshots.mjs`.

## Contact

- Telegram: [@abduvoris_devv](https://t.me/abduvoris_devv)
- Email: abduvorisgayratoc@gmail.com
