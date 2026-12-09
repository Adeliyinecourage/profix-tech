# ProFix Tech — Corporate Website

**Fix. Build. Connect.** · https://profixgh.com

The official digital headquarters of ProFix Tech: device repairs, board-level repairs, IT infrastructure, security systems, automation, digital solutions and technology sales.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js (App Router) + React |
| CMS and admin | Payload CMS, embedded in the Next.js app |
| Database | PostgreSQL |
| Media | Local disk in development, S3-compatible storage in production |
| SEO | Payload SEO plugin, sitemap, robots.txt, structured data (Phase 5/6) |

## Getting started

Requirements: Node.js 20.9+, npm, and PostgreSQL (or Docker).

```bash
npm install
cp .env.example .env          # then set PAYLOAD_SECRET (openssl rand -hex 32)
docker compose up -d          # local PostgreSQL, or point DATABASE_URI at your own
npm run dev
```

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin (the first visit asks you to create the admin account)

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` / `npm start` | Production build and server |
| `npm run typecheck` | TypeScript check |
| `npm run generate:types` | Regenerate `src/payload-types.ts` after changing collections |
| `npm run generate:importmap` | Regenerate the admin import map after adding admin components |
| `npm run migrate:create` | Create a database migration after a schema change |
| `npm run migrate` | Apply migrations (run on every production deploy) |

## Project structure

```
src/
  access/        Access-control helpers (staff, admin, public-create)
  collections/   Users, Media, Pages, Services, Projects, Products,
                 Posts, Testimonials, Enquiries, Bookings
  globals/       Site settings (contact info, locations, social, analytics)
  fields/        Reusable field definitions (slug)
  lib/           Shared helpers
  app/(site)/    Public website
  app/(payload)/ Admin panel and API routes
  payload.config.ts
```

## Content model

- **Services** are grouped into the seven departments (device repair, board repair, networking, security, automation, digital, sales) with offerings, FAQs and target locations (Accra, Bolgatanga, Ghana-wide) for SEO landing pages.
- **Projects, Articles, Products, Testimonials, Pages** support drafts and versions, with SEO metadata fields.
- **Enquiries and Repair bookings** can be created by the public forms but are readable only by signed-in staff. Bookings get an automatic reference such as `PFX-LZ4K9A-7QWD`.
- **Roles:** admin (staff and settings), editor (content), technician (bookings and enquiries). Role-based restrictions beyond admin-only user management are tightened in Phase 4.

## Git workflow

- `main` is production. It is always deployable and protected.
- `dev` is integration. Features merge here first.
- Work happens on short-lived branches off `dev`: `feat/<name>`, `fix/<name>`, `chore/<name>`.
- Open a pull request into `dev`, test, then merge `dev` into `main` to release.
- Commit messages follow Conventional Commits, e.g. `feat(bookings): add repair booking form`.
- Never commit `.env` or uploaded media.

## Security notes

- Public forms need server-side validation and spam protection (Cloudflare Turnstile) before launch (Phase 5).
- Admin login is rate-limited (5 attempts, 15-minute lockout). Sessions expire after 8 hours.
- Security headers are set in `next.config.mjs`.
- In production, schema changes go through migrations, not auto-push.

## Roadmap

1. **Foundation** ← this commit
2. Brand and design system
3. Corporate website pages
4. Administration hardening
5. Business functionality (booking, enquiries, quotations, shop, blog)
6. Quality assurance
7. Deployment on profixgh.com
# profix-tech
