# Deploy Guide (No Coding Needed)

This gets your Furniture AI store live on the internet using **free-tier** tools.

## Option A (Easiest): Vercel + Neon (free Postgres)

### 1) Create accounts
- Vercel: https://vercel.com (sign up with GitHub)
- Neon Postgres: https://neon.tech

### 2) Put the code on GitHub
- Create a new GitHub repo (e.g., `furniture-ai-store`)
- Upload all files from this folder

### 3) Create a Postgres database (Neon)
- In Neon dashboard: **Create Project** → copy your connection string
  e.g. `postgresql://USER:PASSWORD@HOST:PORT/DB?sslmode=require`
- In the **SQL Editor**, run (optional):
  _No manual SQL needed; Prisma migration will set up tables._

### 4) Deploy on Vercel
- In Vercel: **New Project** → Import your GitHub repo
- Root directory: `/` (default)
- When prompted for ENV variables, paste:
  - `NEXT_PUBLIC_SITE_NAME=Adrian Home & Living`
  - `NEXT_PUBLIC_SITE_URL=https://<your-vercel-url>` (you can update after)
  - `DATABASE_URL=postgresql://...` (from Neon)
  - `OPENAI_API_KEY=sk-...` (optional but recommended for AI assistant)
  - `VECTOR_BACKEND=none` (keep `none` for now)
  - (Optional) `STRIPE_SECRET_KEY=sk_live_...` for payments

- Click **Deploy**. First build takes 2–5 minutes.

### 5) Initialize the database
- In Vercel **Deployments → Functions** open a shell (or locally):
  - Locally: `pnpm prisma:migrate` then `pnpm seed` (with DATABASE_URL pointing to Neon)
  - Or push a commit that runs the migration in CI/CD

> Tip: easiest is to run locally once:
```bash
cp .env.production.example .env
# Paste your Neon DATABASE_URL + OPENAI_API_KEY
pnpm i
pnpm prisma:generate
pnpm prisma migrate deploy
node prisma/seed.js
git add . && git commit -m "DB initialized" && git push
```
Vercel will redeploy and the site will read from the now-initialized Neon DB.

### 6) Add your own products
- Use `prisma/seed.js` as a template or connect Prisma Studio locally:
```bash
pnpm dlx prisma studio
```
Add products, images, and policies.

### 7) Connect your own domain
- In Vercel project settings → **Domains** → Add your domain and follow DNS instructions.

---

## Option B: Docker (Render/Fly/Your VPS)

1. Create a Postgres database (e.g., Render, Supabase, Neon). Get the connection string.
2. On your server:
```bash
git clone <your repo>
cd furniture-ai-store
cp .env.production.example .env
# paste DATABASE_URL, OPENAI_API_KEY, etc.
docker compose up --build -d
```
3. Run migrations (inside the container or locally pointing to same DB):
```bash
docker compose exec web npx prisma migrate deploy
node prisma/seed.js
```

---

## Payments (Stripe) – Optional
- Create Stripe account → get **Secret Key**
- Set `STRIPE_SECRET_KEY` in your environment.
- Checkout endpoint is ready; product prices come from your DB.

## AI Assistant (Grounded)
- Set `OPENAI_API_KEY`. The assistant answers only from your **catalog** + **policies** (no hallucinations).
- `app/api/assistant/route.js` controls behavior; swap model if desired.

## Visual Search & Vector Search
- Visual color filter runs in-browser now.
- To enable semantic vector search, choose Pinecone or OpenSearch, set envs, and complete TODOs in `lib/vectorAdapter.js`.

That's it. If you get stuck, share a screenshot of the error and I’ll fix it.
