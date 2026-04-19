# Graphonyx

Multi-page Next.js 16 website for **Graphonyx** — a company selling graphene,
carbon nano-onions (CNO), and functionalized carbon materials to industrial
and academic customers.

## Stack

- **Next.js 16** (App Router, Turbopack, React 19.2)
- **Tailwind CSS v4**
- **PostgreSQL** via **Prisma 7** (with `@prisma/adapter-pg`)
- **NextAuth v5** (credentials provider, admin-only)
- **Resend** for transactional email (optional)
- **Zod** for input validation

## Pages

| Route | Description |
| --- | --- |
| `/` | Hero landing with animated hex/molecular background, stats, featured products |
| `/products` | Product grid with category filters |
| `/products/[slug]` | Product detail with specs, Amazon buy link |
| `/technology` | Manufacturing science & certifications |
| `/contact` | Inquiry form (writes to DB + sends email via Resend) |
| `/admin/login` | Admin sign-in |
| `/admin` | Dashboard with counts |
| `/admin/products` | List / edit / delete products |
| `/admin/products/new` | Create product |
| `/admin/products/[slug]/edit` | Edit product |
| `/admin/inquiries` | View contact-form submissions |

## API routes

| Method | Route | Auth |
| --- | --- | --- |
| GET | `/api/products?category=` | public |
| POST | `/api/products` | admin |
| GET | `/api/products/[slug]` | public |
| PUT | `/api/products/[slug]` | admin |
| DELETE | `/api/products/[slug]` | admin |
| POST | `/api/contact` | public |

Admin protection is enforced via `src/proxy.ts` (Next.js 16's replacement for
`middleware.ts`) and per-route `auth()` checks.

## Local setup

1. **Install dependencies** — `npm install`
2. **Copy env template** — `cp .env.example .env.local` and fill in values
3. **Point `DATABASE_URL` at a Postgres instance** (local or cloud)
4. **Push schema and seed** —
   ```bash
   npm run db:push
   npm run db:seed
   ```
5. **Run the dev server** — `npm run dev`

The app starts on `http://localhost:3000`. The admin portal is at
`/admin/login`; use the `ADMIN_EMAIL` / `ADMIN_PASSWORD` you configured in
`.env.local`.

## Environment variables

See `.env.example` for the full list. Required:

- `DATABASE_URL` — Postgres connection string
- `NEXTAUTH_SECRET` — generate with `openssl rand -base64 32`
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` — admin credentials

Optional:

- `RESEND_API_KEY` / `RESEND_FROM` — enables contact-form email notifications
- `NEXT_PUBLIC_SITE_URL` — used for OG tags, sitemap, robots
- `AUTH_TRUST_HOST=true` — required in many hosted environments

## Deployment to Vercel

1. Push this repo to GitHub.
2. In Vercel, **New Project → Import** your repo.
3. **Storage → Connect Vercel Postgres** (auto-populates `DATABASE_URL` +
   `POSTGRES_*` vars). If you're bringing your own DB, set `DATABASE_URL`
   manually under **Settings → Environment Variables**.
4. Set the remaining env vars: `NEXTAUTH_SECRET`, `ADMIN_EMAIL`,
   `ADMIN_PASSWORD`, `NEXT_PUBLIC_SITE_URL`, and optionally `RESEND_API_KEY`.
5. Vercel picks up `npm run build`, which runs `prisma generate && next build`.
   The first deploy is enough to get a live site.
6. **Run the first migration + seed** from the Vercel CLI or a one-off script:
   ```bash
   npx vercel env pull .env.production.local
   npx prisma db push
   npm run db:seed
   ```
   (Or wire a `postbuild` hook / GitHub Action if you prefer.)

## Replacing placeholder Amazon URLs

The seed script inserts `https://www.amazon.com` as a placeholder for each
product's Amazon listing. Update these via the admin UI at
`/admin/products/[slug]/edit`, or re-run the seed after editing
`prisma/seed.ts`.

## Project structure

```
prisma/
  schema.prisma          Product + Inquiry models
  seed.ts                Seeds the 3 launch products
src/
  auth.ts                NextAuth v5 config (credentials)
  proxy.ts               Admin route protection
  app/
    layout.tsx           Root layout (Orbitron + DM Sans, metadata)
    globals.css          Theme tokens, animations, components
    page.tsx             Home
    products/            Catalog + detail
    technology/          About science
    contact/             Inquiry form
    admin/
      login/             Login page
      (authed)/          Route group — requires session
        page.tsx         Dashboard
        products/        CRUD
        inquiries/       Read inquiries
    api/                 Route handlers (products, contact, NextAuth)
    sitemap.ts           Dynamic sitemap (pulls slugs from DB)
    robots.ts            Disallows /admin + /api
    icon.tsx             Hexagonal carbon atom favicon
  components/            Header, Footer, ProductCard, forms, animated bg
  lib/
    prisma.ts            Prisma client singleton (uses PrismaPg adapter)
    validation.ts        Zod schemas
    email.ts             Resend wrapper
```
