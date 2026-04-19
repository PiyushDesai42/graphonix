# Deploying Graphonyx to Vercel

This project is a Next.js 16 app with a Postgres database (via Prisma 7). The
fastest deploy is the Vercel CLI route below — it takes ~5 minutes.

## One-time setup

```bash
# 1. Install dependencies
npm install

# 2. Log in to Vercel (opens a browser)
npx vercel login
```

## Provision Postgres on Vercel

1. Go to https://vercel.com/dashboard → **Storage** → **Create Database**.
2. Pick **Neon** (recommended — free tier works) or any Postgres integration.
3. Name it `graphonyx-db` and attach it to your account.
4. Note: you'll link it to the project in the next step, which auto-sets
   `DATABASE_URL` as an env var.

## Deploy

```bash
# From the project root:
npx vercel link        # creates a new Vercel project (pick "new")
npx vercel env pull    # pulls any existing env vars
```

Now set the required env vars in the Vercel dashboard
(**Project → Settings → Environment Variables**):

| Key | Value |
| --- | --- |
| `NEXTAUTH_SECRET` | `openssl rand -base64 32` |
| `ADMIN_EMAIL` | your admin login email |
| `ADMIN_PASSWORD` | a strong password |
| `NEXT_PUBLIC_SITE_URL` | `https://YOUR-PROJECT.vercel.app` (update after first deploy) |
| `AUTH_TRUST_HOST` | `true` |
| `RESEND_API_KEY` | *(optional — for contact-form emails)* |

`DATABASE_URL` is populated automatically when you connect the Postgres store
to the project (**Storage → Connect Project**).

Then deploy:

```bash
# Preview deploy first
npx vercel

# ...or go straight to production
npx vercel --prod
```

## Initialize the database

After the first deploy, push the schema and seed the 3 launch products:

```bash
npx vercel env pull .env.production.local  # grabs DATABASE_URL locally
npx prisma db push
npm run db:seed
```

## Post-deploy

- Visit `https://YOUR-PROJECT.vercel.app` — home page, products, technology,
  contact are all live.
- Visit `/admin/login` — sign in with the credentials you set.
- Update `NEXT_PUBLIC_SITE_URL` in Vercel to match the real URL, then redeploy
  so sitemap.xml and OG tags point at production.
- Replace the Amazon placeholder URLs via the admin UI.

## Troubleshooting

- **"DATABASE_URL is not set" at build time** — connect the Postgres store to
  the project under **Storage → Connect Project**, then redeploy.
- **NextAuth "UntrustedHost" error** — set `AUTH_TRUST_HOST=true` in the env
  vars.
- **Admin login loops** — regenerate `NEXTAUTH_SECRET` and redeploy.
