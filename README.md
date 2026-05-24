# Dharvi Closets — Next.js Boutique

[![Open in Bolt](https://bolt.new/static/open-in-bolt.svg)](https://bolt.new/~/sb1-qj7bkcds)

Local development and deployment instructions

Prerequisites:
- Node 18+ (recommended)
- npm or yarn
- A Supabase project (free tier) — you'll need the project URL and anon key

Quick start:

1. Install dependencies

```bash
npm install
```

2. Copy environment example

```bash
cp .env.example .env.local
# then edit .env.local and add your Supabase project values
```

3. Start the dev server

```bash
npm run dev
```

Supabase database setup:
- A Supabase migration is included at `supabase/migrations/20260524125334_007_security_fixes.sql`.
- Apply it using the Supabase SQL editor or `supabase` CLI by pasting the SQL.

Notes:
- This project uses Next.js 13.x. The original spec mentioned Next.js 15 — migrating is optional and will be handled separately.
- Images are currently served unoptimized (see `next.config.js`) to support Supabase-hosted images; consider enabling optimization after configuring remote patterns.

Deployment (free tiers)

- Sign up for Supabase (free) and create a new project. Copy the `Project URL` and `anon` key into `.env.local` as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- In the Supabase SQL editor, run `supabase/schema.sql` then `supabase/migrations/20260524125334_007_security_fixes.sql` to create the schema and policies.
- Optionally seed demo data by starting the Next app and calling the seed endpoint:

```bash
# start dev server
npm run dev

# in a new terminal (after dev started)
curl -X POST http://localhost:3000/api/seed
```

Deploying to Vercel:

1. Push this repo to GitHub.
2. Create a new project on Vercel and import the GitHub repo (Vercel free tier).
3. In Vercel project settings > Environment Variables, add the same `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` values.
4. Deploy — Vercel will build and publish the site.

Notes about images and optimization:
- If you host images in Supabase Storage, add the storage host to `next.config.js` `images.remotePatterns` and consider turning off `unoptimized` for Vercel production builds.

Security and admin:
- Admin features should be protected via Supabase Auth and role checks. The `types/` folder documents table shapes and intended roles.


