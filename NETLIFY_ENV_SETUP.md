# Netlify Environment Variables — Required Setup

Go to: **Netlify Dashboard → Your Site → Site Configuration → Environment Variables**

Add these two variables:

| Variable | Value |
|----------|-------|
| `DATABASE_URL` | Your Neon/Supabase/PostgreSQL connection string e.g. `postgresql://user:pass@host/dbname?sslmode=require` |
| `AUTH_SECRET` | Any long random string e.g. `noor-quran-2026-your-secret-here` |

After adding both variables, **trigger a new deploy** from the Deploys tab.

The site will not work without `DATABASE_URL` set correctly.
