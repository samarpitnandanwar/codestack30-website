# CodeStack 30 — Next.js + Prisma Website

**One stack. 30 seconds. Every day.**
YouTube: https://www.youtube.com/@CodeStack30 · Instagram: https://www.instagram.com/codestack30.daily/

A complete, production-style website for CodeStack 30: animated homepage, Explore/Projects
with stack + category filters and search, project detail pages with **Download ZIP**,
Videos (Shorts & Reels), user **authentication** (signup/login, bcrypt-hashed passwords in
the database), a personal **dashboard with bookmarks**, and an **AI assistant** that
recommends projects. Built with **Next.js (App Router, TypeScript) + Tailwind CSS +
Prisma + PostgreSQL + NextAuth**.

> **Honest note on project sizes:** project ZIPs are source code (KBs–MBs). The flagship
> ML projects use datasets/model weights that can reach **1–2 GB** — those are *linked*
> in each project's README for separate download, not bundled, because free hosting
> cannot serve GB-sized downloads. This is how real ML platforms ship too.

---

## 🚀 Go live FREE in 5 steps (Neon + Vercel) — about 10 minutes

Muse cannot create accounts in your name, so these two free signups are yours
(2 minutes each, no card needed). Everything else is ready.

1. **Free database (Neon):** go to https://neon.tech → sign up free → *Create project*
   (name: `codestack30`) → copy the **connection string** it shows
   (`postgresql://...sslmode=require`). This is your `DATABASE_URL`.
   *(Supabase https://supabase.com also works the same way.)*
2. **Put the code on GitHub (free):** create a free account at https://github.com if needed,
   create a new repository `codestack30-nextjs`, and upload this folder's files
   (GitHub web upload works: *Add file → Upload files*). Do **not** upload `node_modules`
   or any `.env` file.
3. **Free hosting (Vercel):** go to https://vercel.com → sign up free with GitHub →
   *Add New → Project* → import `codestack30-nextjs`.
4. **Add environment variables** in Vercel (Project → Settings → Environment Variables):
   - `DATABASE_URL` = the Neon connection string from step 1
   - `NEXTAUTH_SECRET` = any long random string (e.g. from https://generate-secret.vercel.app/32)
   - `NEXTAUTH_URL` = your Vercel URL after first deploy (e.g. `https://codestack30-nextjs.vercel.app`), then redeploy
   - `OPENAI_API_KEY` = *(optional)* your OpenAI key for the full AI assistant.
     Without it, the built-in smart recommender answers for free.
5. **Deploy, then create tables + seed data:** click *Deploy* in Vercel. Then on your
   computer, in this folder, run once (with the same `DATABASE_URL` in a local `.env`):
   ```bash
   npm install
   npx prisma db push      # creates all tables in Neon
   npm run db:seed         # adds 10 projects, 2 videos, demo user
   ```
   Refresh your Vercel URL — **your website is live** 🎉
   Test login: `demo@codestack30.dev` / `demo1234` (change or delete this demo user later).

Every future `git push` (or GitHub upload) auto-redeploys on Vercel free tier.

---

## 💻 Run locally

```bash
npm install
cp .env.example .env        # then paste your Neon DATABASE_URL + a NEXTAUTH_SECRET
npx prisma db push          # create tables
npm run db:seed             # seed projects/videos/demo user
npm run dev                 # http://localhost:3000
```

Useful commands: `npm run build` (production build), `npm run db:studio` (visual DB editor),
`npx prisma migrate dev` (versioned migrations instead of `db push`).

## 🗄️ Database (Prisma schema — `prisma/schema.prisma`)

- **User** (name, email, bcrypt `passwordHash`, role) + **Account / Session / VerificationToken** (NextAuth)
- **Project** (slug, title, description, stacks[], category, difficulty, featured, files JSON for ZIP download)
- **Video** (title, topic, YouTube + Instagram URLs, 7 AM/7 PM slot)
- **Bookmark** (user ↔ project, unique pair)

Seeded projects include flagship ML/full-stack builds — Fraud Detection ML Platform,
AI Resume Screener, Campus Placement Portal, Realtime Collaborative Code Editor — plus
starter kits (Focus Orbit, CSS Grid City Builder, Type Guard Playground, Python Data
Cleaner, React Component Recipe Builder, API Status Moodboard). Topics come from
Samarpit's 430+ technology list; add 2 new projects + 2 videos daily by inserting rows
(Prisma Studio or a small script) — no code change needed.

## 🤖 AI assistant

`POST /api/ai` — if `OPENAI_API_KEY` is set, it answers with an OpenAI-compatible LLM
(model from `OPENAI_MODEL`, default `gpt-4o-mini`) grounded in the project catalogue.
If no key is set, a built-in recommender ranks catalogue projects by your goal/level.
**No API key is ever hard-coded** — keys live only in `.env` / Vercel env vars.

## 🔐 Security notes

- Passwords are stored only as bcrypt hashes (cost 12); plain passwords never touch the DB.
- Never commit `.env`. `.env.example` contains placeholders only.
- Change/delete the seeded demo user before sharing the site publicly.

## 📁 Structure

```
prisma/schema.prisma   Database models        prisma/seed.ts        Seed data
src/app/               Pages + API routes     src/components/       Navbar, cards, forms, AI chat
src/lib/catalog.ts     Seed catalogue         src/lib/auth.ts       NextAuth config
src/lib/queries.ts     DB reads + fallback    src/lib/zip.ts        Download-ZIP writer
```
