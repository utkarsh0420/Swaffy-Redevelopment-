# SWAFFY Website & Platform

Official web application for **SWAFFY** — a technology-driven growth, systems, and software company, and creators of **Swaffy Solar OS**.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript (strict mode)
- **UI & Styling**: React 18, Tailwind CSS v4, Framer Motion, Lucide React
- **Theme & Analytics**: `next-themes` (dark/light mode), `@vercel/analytics`

## Routes & Structure

```text
app/
├── api/chat/route.ts       # Website assistant API endpoint
├── about/page.tsx          # About SWAFFY
├── contact/page.tsx        # Contact & enquiry form
├── services/page.tsx       # Growth, Development, Automation & AI, Business Systems
├── solar-os/page.tsx       # Swaffy Solar OS product showcase
├── work/page.tsx           # Legacy redirect to /solar-os
├── layout.tsx              # Root layout, metadata, JSON-LD, ThemeProvider, SiteShell
├── page.tsx                # Home page
├── robots.ts               # Dynamic robots.txt
└── sitemap.ts              # Dynamic sitemap.xml

components/
├── about/                  # About page sections
├── contact/                # Contact page form & details
├── home/                   # Home page sections (hero, pillars, capabilities, Solar OS, workflow, CTA)
├── services/               # Services page content
├── solar-os/               # Solar OS page content & interactive orbit
├── ui/                     # Shared UI primitives (badge, button, card, orbital timeline, theme toggle)
├── conversation-modal.tsx  # Global enquiry modal
├── footer.tsx              # Site footer
├── header.tsx              # Site navigation header
├── motion-reveal.tsx       # Scroll reveal animation wrapper
├── site-shell.tsx          # Shared layout shell & conversation context
├── swaffy-chatbot.tsx      # Interactive website assistant widget
├── swaffy-logo.tsx         # Brand mark component
└── theme-provider.tsx      # Theme context provider

lib/
├── chatbot-knowledge.ts    # Knowledge base and query matching for /api/chat
├── swaffy-data.ts          # Contact details, navigation, services, and Solar OS modules
└── utils.ts                # Tailwind class merging helper
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables (optional)

Copy `.env.example` to `.env.local` if you want to override the default public configuration:

```bash
cp .env.example .env.local
```

| Variable | Description | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL for metadata, `sitemap.xml`, and `robots.txt` | `https://swaffy.com` |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Web3Forms access key for contact and conversation forms | Built-in project key |

> Never commit `.env` or `.env.local` files. Only `.env.example` is tracked in git.

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| `dev` | `npm run dev` | Start the Next.js development server |
| `build` | `npm run build` | Build the production bundle |
| `start` | `npm run start` | Start the production server |
| `lint` | `npm run lint` | Run Next.js linting |

## Production Deployment

The project is ready for deployment on **Vercel** or any Node.js hosting platform supporting Next.js 16:

1. Verify typechecking and production build locally:
   ```bash
   npx tsc --noEmit
   npm run build
   ```
2. Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in your hosting provider's environment settings if using custom values.
3. Deploy with Vercel (`vercel --prod`) or run `npm run start` after `npm run build` on a Node.js server.
