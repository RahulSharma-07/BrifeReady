# BriefReady — Deployment Guide

## Production Build

The production build is verified with Next.js 16.5.1. Run `npm run build` before deploying.

---

## Step 1 — Set up Supabase

1. Go to [supabase.com](https://supabase.com) → **New project**
2. Once created, go to **SQL Editor** and run the entire contents of `supabase/schema.sql`
3. Go to **Settings → API** and copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon / public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role key** → `SUPABASE_SERVICE_ROLE_KEY`

---

## Step 2 — Get an AI API key

**Groq (recommended — free, fastest):**
1. Go to [console.groq.com/keys](https://console.groq.com/keys)
2. Click **Create API Key**
3. Copy it → `GROQ_API_KEY`

**Google Gemini (free alternative):**
1. Go to [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Click **Create API key**
3. Copy it → `GEMINI_API_KEY`

You only need **one** key. The app falls back automatically: Groq → Gemini → OpenAI.

---

## Step 3 — Deploy to Vercel

### Option A — Vercel CLI (fastest)

```bash
npm i -g vercel
cd briefready
vercel
```

When prompted, add all environment variables from `.env.example`.

### Option B — Vercel Dashboard (GitHub)

1. Push your code to GitHub:
   ```bash
   git remote add origin https://github.com/YOUR_USER/briefready.git
   git push -u origin main
   ```

2. Go to [vercel.com/new](https://vercel.com/new) → **Import Git Repository**

3. Select your repo → **Configure Project**

4. Add these **Environment Variables**:

   | Variable | Value |
   |----------|-------|
   | `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon key |
   | `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase service role key |
   | `GROQ_API_KEY` | Your Groq API key |
   | `GEMINI_API_KEY` | Your Gemini key (optional) |
   | `OPENAI_API_KEY` | Your OpenAI key (optional) |

5. Click **Deploy** — Vercel auto-detects Next.js, no extra config needed.

---

## Step 4 — Configure Supabase Auth redirect URLs

After deploying, go to Supabase → **Authentication → URL Configuration**:

- **Site URL:** `https://your-app.vercel.app`
- **Redirect URLs:** `https://your-app.vercel.app/**`

This is required for email confirmation and password reset links to work.

---

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes (for auth) | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes (for auth) | Supabase public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional | For admin operations |
| `GROQ_API_KEY` | Yes (one AI key needed) | Groq — free, fastest |
| `GEMINI_API_KEY` | Optional | Google Gemini fallback |
| `OPENAI_API_KEY` | Optional | OpenAI fallback |

**Without Supabase:** The app still works fully for guest users (analyse, generate brief, export PDF). Only project saving and auth are disabled.

**Without any AI key:** The app will show a setup notice and prompt for a key.

---

## Local Development

```bash
# Install dependencies
npm install

# Copy env template
cp .env.example .env.local
# Edit .env.local with your keys

# Run database schema
# → Open supabase/schema.sql in Supabase SQL Editor and run it

# Start dev server
npm run dev
# → http://localhost:3000
```

## Production Build Check

```bash
npm run build
# Should output: "✓ Compiled successfully" with zero errors
```
