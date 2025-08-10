# Auto-deploy with DB Migrations and Seed on Vercel

This project is preconfigured so that **Vercel** will automatically run database migrations and seed example products **before** building the site.

## Deploy Steps (No Coding Required)

1. Push this folder to GitHub.
2. Create a free **Postgres** database at [Neon](https://neon.tech) and copy the connection string.
3. In **Vercel**, import your GitHub repo as a new project.
4. In the project setup:
   - Add environment variables:
     - NEXT_PUBLIC_SITE_NAME = Adrian Home & Living
     - NEXT_PUBLIC_SITE_URL = https://<your-vercel-project>.vercel.app
     - DATABASE_URL = (paste your Neon connection string)
     - OPENAI_API_KEY = (optional for AI assistant)
     - VECTOR_BACKEND = none
   - Optional: STRIPE_SECRET_KEY for payments
5. Set **Build Command** in Vercel to:
```
npm run vercel-build
```
6. Click **Deploy**. In ~3–6 minutes your live site will be online with demo products.

