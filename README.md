# Furniture AI Store (Next.js)

A minimal, **AI-enabled** furniture e‑commerce starter:
- Hybrid search (keyword + optional vector backend)
- RAG assistant grounded on your catalog & policies
- Stripe Checkout (optional)
- Prisma + SQLite (switchable to Postgres)
- PWA + JSON-LD + accessible UI

## Quickstart
```bash
# 1) Install
pnpm i    # or npm i / yarn

# 2) Configure env
cp .env.example .env

# 3) DB & seed
pnpm prisma:generate
pnpm prisma:migrate
pnpm seed

# 4) Run
pnpm dev

# Open: http://localhost:3000
```

## Vector search adapters
- Set `VECTOR_BACKEND=none` (default) for lexical-only
- For Pinecone/OpenSearch, implement the TODOs in `lib/vectorAdapter.js` and set env vars.

## RAG assistant
- Needs `OPENAI_API_KEY`
- API route: `app/api/assistant/route.js` uses `gpt-4o-mini` with strict grounding (product + policies).

## Payments
- Add `STRIPE_SECRET_KEY` to enable Checkout. The demo path returns a stub if unset.

## Production
- Use Postgres: set `DATABASE_URL` and update `schema.prisma` if needed.
- Add image CDN, analytics, and SLO monitoring (OpenTelemetry) per your platform.
