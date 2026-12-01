# FaunaHeaven

FaunaHeaven is an Indonesian-language wildlife education platform: learners read short materi about protected Indonesian animals, take a kuis on each one to earn coins, and spend the coins on EcoKuji ticket boxes to collect FaunaDex animal cards.

Built with Next.js 16 (App Router), React 19, TypeScript, PostgreSQL, Prisma 7, Better Auth, Tailwind CSS 4, shadcn/ui and Zod.

## Getting started

1. Create `.env` with `DATABASE_URL`, `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL`. In production also set `NEXT_PUBLIC_SITE_URL` (for example `https://faunaheaven.dhil.xyz`). Canonical URLs, social previews and the sitemap use it, and it falls back to `BETTER_AUTH_URL`. Set `WHATSAPP_NUMBER` (for example `6281234567890`) to show the "Hubungi via WhatsApp" contact button on the FAQ page.
2. Install dependencies with `npm install` (or `bun install`).
3. Apply the schema and seed data:

    ```bash
    npx prisma migrate dev
    npx prisma db seed
    ```

4. Start the app with `npm run dev`.
5. Sign up, then make your account an admin:

    ```bash
    npm run admin:grant -- you@example.com          # promote
    npm run admin:grant -- you@example.com --revoke # demote
    ```

## Features

| Area | What it does |
| --- | --- |
| Materi | `/materi`: one reading page per animal (facts, story, fun fact, recap), filterable by animal class. |
| Kuis | `/kuis`: a server-graded 5-question quiz per materi, rewarded once. Materi and kuis share a slug and a `Journal` row. |
| EcoKuji | One ticket box per animal class, built from the 25 materi animals (40 tickets: UR 2, SSR 6, SR 12, N 20); card art is each animal's `/public/icon` image and FaunaDex cards link to their materi. Each remaining ticket is equally likely. Whoever draws the final ticket also wins the box's MUR "Last One" prize, then the box refills. 1x / 10x pulls, idempotent per request key. |
| FaunaDex | Card collection; spare duplicates convert to coins (or can be gifted via the API). |
| Daily | Daily login reward and daily missions that reset at midnight **WIB (Asia/Jakarta)**. |
| Promo codes | Time-boxed codes with optional global redemption caps. |
| Leaderboard | Most cards and most unique species. |
| FAQ | Searchable FAQ plus a WhatsApp contact button (when `WHATSAPP_NUMBER` is set). |
| Admin | `/admin`: create, edit and delete every resource, plus an audit log. |

## Architecture

- **Reads** are server components querying Prisma directly. `getCurrentUser()` is cached per request.
- **Mutations** live under `src/app/api`, validate input with Zod, and return `{ data }` or `{ error: { code, message, fieldErrors? } }` (see `src/lib/api.ts`).
- **Header**: `<SiteNav />` (server) loads the user's name, coins and role. Client actions call `router.refresh()` to update it.
- **Business state** is stored only in PostgreSQL. Browser storage holds only the theme preference.

### Coin and collection integrity

All reward logic lives in `src/lib/gamification.ts` and `src/lib/learning.ts`:

- Every transaction that reads and then writes coins starts with `lockWallet()` (`src/lib/wallet.ts`), a `SELECT … FOR UPDATE` on the user's wallet. Concurrent requests from one user are serialised, so balance checks and "already claimed?" checks cannot race.
- Shared limits use conditional updates: duplicate conversion and gifting only decrement when `quantity >= 2`; promo caps only increment while `redemptionCount < maxRedemptions`. A spin locks every prize row of its box with `FOR UPDATE`, so two players can never take the same ticket or both win the last one.
- Each coin change writes a `CoinTransaction` with a unique `(userId, type, referenceId)`, and each reward is paid at most once.
- Pure rules (quiz reward, ticket draw and chance, conversion values, daily amount) live in `src/lib/reward-rules.ts` and are unit tested. The EcoKuji chance dialog uses the same `ticketChance` function as the server's `drawTicket`.
- "Today" is the Jakarta calendar day (`src/lib/dates.ts`).

### Admin

Admin is config-driven. `src/lib/admin/resources.ts` describes each resource's fields and table columns (it is shared by client and server). `src/lib/admin/server.ts` maps each resource to its Prisma model and adds cross-field validation and data shaping.

- `GET/POST /api/admin/[entity]`, `PATCH/DELETE /api/admin/[entity]/[id]`, and `GET /api/admin/options` for relation dropdowns.
- Every endpoint calls `requireAdmin()`, and `/admin` pages redirect non-admins.
- Every write is recorded in `AdminAuditLog`. Deleting something that is still referenced (for example a promo code that has been redeemed) returns a 409 with a hint to deactivate it instead.
- To add a resource, add an entry to both files. The UI and API pick it up automatically.

### Metadata and icons

Site identity (name, description, brand colours, paw glyph) lives in `src/lib/site.ts`. The root layout sets the title template, Open Graph/Twitter cards and theme colours. Pages set their own titles, and materi and kuis pages generate titles, descriptions and preview images from the database. Icons are file-based: `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.tsx` and `app/opengraph-image.tsx` (generated share card), plus `manifest.ts`, `robots.ts` and `sitemap.ts`. Admin, profile, FaunaDex, missions and promo pages are `noindex`.

### Theming

Colours are semantic tokens defined in `src/app/globals.css` (`paper`, `surface`, `mint`, `ink`, `ink-soft`, `ink-muted`, `line`, `forest`, `forest-fg`, `coral`, `gold-*` …) and switch with the `.dark` class. Use `bg-surface text-ink`, not raw hex values. An inline script in the root layout applies the saved theme (or the OS preference) before first paint.

## Verification

```bash
npm run typecheck
npm run lint
npm test
npx prisma validate
npm run build
```
