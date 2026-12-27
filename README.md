# Bright Smile Dental Clinic

A complete, production-ready website for a modern dental clinic, built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS 4**, **Framer Motion** and **Supabase**.

The public website is fully browsable out of the box thanks to built-in sample content, and upgrades to live content, online bookings and a full admin panel as soon as a Supabase project is connected.

![Bright Smile Dental Clinic — smile gallery](docs/screenshot.webp)

## Features

### Public website

- **Home page** with hero, featured services, animated stats, patient reviews carousel and FAQ preview
- **Services** — nine treatments with detail pages (benefits, treatment steps, duration and per-service FAQs)
- **Dentists** — specialist profiles with experience, credentials and photos
- **Smile gallery** — before/after cases filterable by treatment
- **Health blog** — article listing and reading pages
- **Online booking** — three-step appointment request form with validation
- **Patient reviews** — auto-rotating carousel of approved reviews and a submission form
- **FAQ** page with animated accordion
- **About** and **Contact** pages with address, hours and embedded map
- SEO ready: dynamic metadata, Open Graph/Twitter image, `sitemap.xml` and `robots.txt`

### Admin panel (`/admin`)

- Email/password sign-in with an optional `ADMIN_EMAILS` allowlist
- Dashboard with at-a-glance counts
- Appointment requests with status workflow (pending → contacted → confirmed) and **live notifications** (bell, toast, sound and browser notification via Supabase Realtime)
- Review moderation (approve, unapprove, delete)
- Full CRUD for services, dentists, smile gallery, blog posts and FAQs
- Image uploads to Supabase Storage for gallery and dentist photos

### Built-in demo mode

If Supabase is not configured — or the configured project is unreachable — the site does **not** break:

- Public pages fall back to the seed content in `src/data/` (services, dentists, gallery images, blog posts, reviews, FAQs)
- Booking and review submissions return a polite "portfolio demo" confirmation without persisting anything
- `/admin/login` explains that the live admin panel needs a Supabase project

The reachability check is cached per server instance for 60 seconds, so there is no timeout on every request.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Proxy, Route Handlers)
- [React 19](https://react.dev) & TypeScript
- [Tailwind CSS 4](https://tailwindcss.com) with custom brand tokens
- [Framer Motion](https://motion.dev) & [Lucide](https://lucide.dev) icons
- [Supabase](https://supabase.com) — Postgres, Auth, Storage, Realtime (`@supabase/ssr`)

## Getting started

```bash
npm install
cp .env.example .env.local   # optional — the site runs in demo mode without it
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script          | Description                |
| --------------- | -------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Production build           |
| `npm run start` | Serve the production build |
| `npm run lint`  | Run ESLint                 |

## Environment variables

| Variable                        | Required | Description                                                                 |
| ------------------------------- | -------- | --------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | No       | Supabase project URL. Leave empty to stay in demo mode.                     |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | No       | Supabase anon (publishable) key.                                            |
| `ADMIN_EMAILS`                  | No       | Comma-separated list of emails allowed into `/admin`. Empty = any signed-in user. |
| `NEXT_PUBLIC_SITE_URL`          | No       | Canonical URL for metadata, Open Graph and sitemap. Falls back to `VERCEL_PROJECT_PRODUCTION_URL`, then `http://localhost:3000`. |

## Connecting Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** and run [`supabase/schema.sql`](supabase/schema.sql). It creates all tables, Row Level Security policies, the two public storage buckets (`gallery-photos`, `dentist-photos`) and adds `bookings` to the Realtime publication. If your project already has a `supabase_realtime` publication entry for `bookings`, skip that statement.
3. In **Authentication → Providers**, keep Email enabled and **disable public sign-ups** (users are created by an admin from the Supabase dashboard).
4. In **Authentication → Users**, create the clinic's admin user. Optionally add its email to `ADMIN_EMAILS`.
5. Copy the project URL and anon key into `.env.local`:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ADMIN_EMAILS=you@example.com
   ```

6. Restart the dev server and sign in at `/admin/login`.

Optional: add the seed content from `src/data/` to the database if you want to edit it from the admin panel. When a table is empty or unreachable, the public site shows the built-in seeds instead.

### Security notes

- RLS is enabled on every table: visitors can only read approved reviews and public content, submit bookings and reviews, and nothing else.
- Admin pages and management actions are restricted to authenticated users whose email is in `ADMIN_EMAILS` (when set). Because `authenticated` policies are used for admin CRUD, keep public sign-ups disabled in Supabase Auth.
- Booking and review submissions go through server Route Handlers (`/api/bookings`, `/api/reviews`) that validate input before inserting.

## Project structure

```
src/
├─ app/
│  ├─ admin/          # Protected admin panel (dashboard, bookings, reviews, CRUD)
│  ├─ api/            # Route handlers for bookings and reviews
│  ├─ blog/           # Article list and detail pages
│  ├─ services/       # Service list and detail pages
│  ├─ gallery/        # Before/after smile gallery
│  ├─ booking/        # Online appointment request
│  ├─ faq/            # FAQ page
│  └─ ...             # Home, about, contact, sitemap, robots
├─ components/        # UI and admin components
├─ data/              # Built-in seed content used in demo mode
├─ lib/               # Content layer, site URL helpers, Supabase clients
└─ proxy.ts           # Route protection for /admin
public/
├─ images/            # Hero, services, gallery photos and icon
├─ og.png             # Open Graph / Twitter image (1200×630)
└─ sound/             # Admin notification sound
supabase/schema.sql   # Tables, RLS policies, storage buckets and Realtime
```

## Content layer

Public pages never talk to Supabase directly. They call helpers in `src/lib/content.ts` (`getServices`, `getDentists`, `getBlogPosts`, `getGalleryItems`, `getApprovedReviews`, `getFaqs`), which:

1. check whether Supabase is configured and reachable (`src/lib/supabase/status.ts`),
2. query the database when it is,
3. otherwise return the seed data from `src/data/`.

This keeps every page fast and functional even when the database is offline.

## License

[MIT](LICENSE) © 2026 Aria Shabani
