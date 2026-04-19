# Nike E-Commerce

A sample Nike e-commerce storefront built with Next.js 16, TypeScript, Tailwind
CSS, Drizzle ORM on Neon Postgres, better-auth, and Zustand.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, TypeScript, ESLint)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Drizzle ORM](https://orm.drizzle.team) + [Neon](https://neon.tech) Postgres
- [better-auth](https://www.better-auth.com) for authentication
- [Zustand](https://zustand-demo.pmnd.rs) for client-side cart state

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the env template and fill in values:

   ```bash
   cp .env.example .env
   ```

   `DATABASE_URL` must be a Neon Postgres connection string (e.g.
   `postgres://user:pass@ep-foo.neon.tech/neondb?sslmode=require`).

3. Push the schema and seed sample Nike products:

   ```bash
   npm run db:push
   npm run db:seed
   ```

4. Start the dev server:

   ```bash
   npm run dev
   ```

   Open <http://localhost:3000>.

## Scripts

| Script                | What it does                                     |
| --------------------- | ------------------------------------------------ |
| `npm run dev`         | Start the Next.js dev server                     |
| `npm run build`       | Production build                                 |
| `npm start`           | Start the production server (after `build`)      |
| `npm run lint`        | Run ESLint                                       |
| `npm run typecheck`   | Run `tsc --noEmit`                               |
| `npm run db:push`     | Push the Drizzle schema to the database          |
| `npm run db:generate` | Generate SQL migrations from schema changes      |
| `npm run db:migrate`  | Apply generated migrations                       |
| `npm run db:seed`     | Seed the `products` table with Nike items        |
| `npm run db:studio`   | Launch Drizzle Studio                            |

## Project layout

```
src/
  app/
    api/auth/[...all]/route.ts   # better-auth handler
    layout.tsx
    page.tsx                      # homepage: server-renders products from DB
  components/
    add-to-cart-button.tsx        # client component using Zustand
    cart-summary.tsx
  db/
    index.ts                      # Drizzle client (Neon HTTP)
    schema.ts                     # products + better-auth tables
    seed.ts                       # sample Nike products
  lib/
    auth.ts                       # better-auth server config
    auth-client.ts                # better-auth React client
  stores/
    cart-store.ts                 # Zustand cart store
drizzle.config.ts
```
