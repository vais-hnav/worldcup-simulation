# World XI Clash

World XI Clash is an original football draft simulator inspired by the broad roll-and-draft idea of historic national-team games. It does not copy the code, UI, logos, ratings, assets, or proprietary database from any original site. The included data uses real public World Cup squad roster names with original game ratings and attributes.

## Stack

- Next.js 15 App Router, React, TypeScript strict mode
- Tailwind CSS 4
- Framer Motion
- Cloudflare Worker + Durable Object realtime rooms for production
- Legacy local Socket.IO room server kept as a development/reference fallback
- Zustand guest session persistence
- PostgreSQL-ready Prisma schema
- Node test runner via `tsx`
- pnpm

## Features

- Landing page with stadium, pitch, flags, trophy silhouette, dice, and neon scoreboard
- Solo Draft with a four-match cup-run simulation
- Local Demo Mode for two players drafting sequentially in one browser
- Friend 1v1 rooms with short room codes, reconnect by username, lobby readiness, independent drafts, hidden opponent picks, rerolls, and match start
- Draft modes: Classic, Memory, Draft Duel
- Rerolls: Classic/Draft Duel get 3, Memory gets 1; a same-nation reroll keeps the nation and switches World Cup year when another squad is available
- Formations: 4-3-3, 4-4-2, 4-2-3-1, 3-5-2, 5-3-2, 4-2-4
- Match reveal that animates over roughly 15-25 seconds before showing the final score, xG, possession, MVP, pitch XIs, share/copy, rematch, and downloadable poster card

## Setup

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Open `http://localhost:3000`.

The default `pnpm dev` command starts the original local Node server and is fine for UI and solo work. For create/join room realtime parity, use:

```bash
pnpm cf:preview
```

The Cloudflare preview runs the OpenNext Worker bundle and the Durable Object WebSocket room server.

## Environment

```bash
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/world_xi_clash?schema=public"
# Optional. Leave unset for same-origin Cloudflare Workers.
NEXT_PUBLIC_REALTIME_URL="https://your-realtime-worker.example.com"
PORT=3000
```

`DATABASE_URL` is only required for Prisma migration/seed work. The playable demo uses the static dataset in `lib/data/demo-data.ts`, so the app can run before a database exists.

## Database

```bash
pnpm db:generate
pnpm db:migrate
pnpm db:seed
```

Models are defined in `prisma/schema.prisma`:

- `UserSession`
- `Room`
- `RoomPlayer`
- `DraftPick`
- `MatchResult`
- `Country`
- `TournamentSquad`
- `Player`

## Expanding The Player Database

The roster source of truth is `lib/data/world-cup-rosters.generated.ts`, generated from public year-specific Wikipedia squad tables. The current generated file covers every men’s World Cup year from 1930 through 2026 with 537 tournament squads and 12,209 player entries. `lib/data/demo-data.ts` converts those public roster facts into the app’s `Country`, `TournamentSquad`, and `Player` shapes, then creates original game ratings from position, squad era, country strength tier, and shirt number. It does not import another game’s ratings or proprietary database.

Regenerate the roster file with:

```bash
pnpm data:import-world-cups
```

To expand or correct later:

1. Update `scripts/import-world-cup-squads.ts` if a public squad table format or country code mapping changes.
2. Run `pnpm data:import-world-cups`.
3. Tune original rating-generation logic in `lib/data/demo-data.ts` if needed.
4. Run `pnpm db:seed` to upsert the generated data into PostgreSQL.

A CSV/JSON import can be added by mapping rows into the existing `Player`, `Country`, and `TournamentSquad` shapes. Keep ratings original to your game; do not import proprietary ratings/databases from another game or site.

## Simulation Formula

The engine lives in `lib/game`.

- `formations.ts`: formation slots, unit counts, and position compatibility
- `draft.ts`: roll, pick, skip, CPU draft, and lineup building
- `ratings.ts`: team strength buckets
- `simulation.ts`: deterministic match simulation with seed support

Team strength calculates:

- `attackScore`: forwards plus attacking midfield influence
- `midfieldScore`: midfield average with formation control modifier
- `defenseScore`: defenders plus midfield cover and goalkeeper contribution
- `chemistryScore`: same country/year bonuses, fit average, and full-XI coverage
- `overall`: weighted combination of adjusted ratings, unit scores, chemistry, and star-player bonus

Match xG is based on attack versus opponent defense, midfield control, chemistry, and controlled variance. Goals use a Poisson-like converter with clamps to keep most scores plausible while still allowing rare blowouts such as 7-0. Knockout draws can go to penalties.

## Tests

```bash
pnpm test
pnpm exec tsc --noEmit
pnpm exec eslint
pnpm exec next build
```

Current unit tests cover full squad data size, real-name roster anchors, formation size, goalkeeper-only rules, flexible position penalties, deterministic simulation, and strength buckets.

## Cloudflare Deployment

This repo is configured for Cloudflare Workers with OpenNext and Durable Objects.

```bash
pnpm cf:build
pnpm cf:deploy
```

Cloudflare files:

- `wrangler.jsonc`: Worker name, OpenNext assets, Durable Object binding, and migration
- `open-next.config.ts`: OpenNext Cloudflare adapter config
- `custom-worker.ts`: wraps the generated OpenNext Worker and handles `/realtime/create` plus `/ws/:roomCode`

For automatic deployments on push, connect the repository to **Workers Builds** in Cloudflare:

- Worker name: `worldcup-simulation`
- Git repository: `vais-hnav/worldcup-simulation`
- Production branch: `main`
- Build command: `pnpm install --frozen-lockfile && pnpm cf:build`
- Deploy command: `pnpm exec wrangler deploy --x-autoconfig=false`

Cloudflare Workers Builds will then run on each push to `main`.

The older Node + Socket.IO server remains for local fallback/reference, but production realtime is Cloudflare Durable Objects.

## Preview Descriptions

Generated preview descriptions are included instead of screenshot assets to keep the repository lightweight. The verified live pages render as:

- Landing: dark stadium gradient, animated flag tiles on a full pitch, trophy silhouette, neon 7-0 scoreboard, and Create/Join/Solo buttons.
- Solo Draft: left control rail with mode/formation settings, central pitch XI, dice roll panel, squad cards, and skip counter.
- Room Lobby: large room code, copy-link action, host/guest readiness panels, formation/mode settings.
- Result: poster-style score card with MVP, team overalls, stats, timeline, pitch XIs, share/copy/download/rematch actions.
