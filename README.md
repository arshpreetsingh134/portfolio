# Portfolio — Arshpreet Singh Bhatia

Two-app portfolio system:

- **public-app** (port 3000) — public-facing portfolio site
- **admin-app** (port 3001) — private CMS for publishing blogs and resources

Both read/write from **Supabase Cloud**.

---

## Quick Start

### 1. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run both migration files in order:
   - `supabase/migrations/001_schema.sql` — creates tables and RLS policies
   - `supabase/migrations/002_seed.sql` — seeds 3 blog posts and 6 resources
3. Go to **Authentication → Users** and create your admin user
4. Copy your project URL and anon key from **Settings → API**

### 2. Configure environment

```bash
cp .env.example .env
# Edit .env with your Supabase URL and anon key
```

### 3. Run with Docker

```bash
docker-compose up --build
```

- Public site: http://localhost:3000
- Admin CMS: http://localhost:3001

### 4. Add your resume PDF

Copy your resume to:

```
public-app/public/resume.pdf
```

---

## Local Development (without Docker)

```bash
# Terminal 1 — public site
cd public-app
npm install
echo "VITE_SUPABASE_URL=..." > .env
echo "VITE_SUPABASE_ANON_KEY=..." >> .env
npm run dev   # http://localhost:5173

# Terminal 2 — admin CMS
cd admin-app
npm install
echo "VITE_SUPABASE_URL=..." > .env
echo "VITE_SUPABASE_ANON_KEY=..." >> .env
npm run dev   # http://localhost:3001
```

---

## Admin CMS Usage

1. Open http://localhost:3001
2. Sign in with the Supabase Auth credentials you created
3. **Blog Posts** — write Markdown, set slug, toggle Published to go live
4. **Resources** — add links, PDFs, videos with title and category

Changes are immediately visible on the public site — no rebuild needed.

---

## Deploy to Vercel + Supabase Cloud

Both apps are standard Vite React apps. Deploy each as a separate Vercel project:

1. Import `public-app/` as a Vercel project
2. Import `admin-app/` as a second Vercel project
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as environment variables in each project's Vercel settings
4. Supabase Cloud is already the database — no extra hosting needed

---

## Tech Stack

| Layer    | Technology                                      |
| -------- | ----------------------------------------------- |
| Frontend | React 18, Vite, Tailwind CSS v3                 |
| Database | Supabase (PostgreSQL + RLS)                     |
| Auth     | Supabase Auth (email/password)                  |
| Hosting  | Docker (local) / Vercel + Supabase Cloud (prod) |
| Content  | Markdown stored in Supabase                     |
