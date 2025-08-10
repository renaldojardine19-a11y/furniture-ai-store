# One-Click Deploy (No Command Line)

This project is pre-configured so Vercel will run the database migration and seed automatically during the build.

## Steps
1) Create Neon account → create a new Postgres project → copy the connection string.
2) Put this folder into a new GitHub repo.
3) Go to Vercel → New Project → Import your repo.
4) When prompted for Environment Variables, add:
   - NEXT_PUBLIC_SITE_NAME = Adrian Home & Living
   - NEXT_PUBLIC_SITE_URL = https://<your-project>.vercel.app
   - DATABASE_URL = (paste your Neon connection string)
   - OPENAI_API_KEY = (optional, enables AI assistant)
   - VECTOR_BACKEND = none
   - (Optional) STRIPE_SECRET_KEY = sk_live_...  # if you want Stripe checkout
5) Click Deploy. That's it.
   - The build runs: prisma generate → migrate deploy → seed → build
   - After a few minutes, your site is live with example products.
