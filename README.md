# Veyra Orbital

Launch website for **Veyra Orbital** — a fictional company selling week-long stays on a
private station in low Earth orbit. A cinematic landing page plus a "Reserve a seat" flow
backed by its own API.

**Live:** https://npt-ebon.vercel.app

| | Hosted on |
| --- | --- |
| Client | Vercel — https://npt-ebon.vercel.app |
| API | Render — https://veyra-orbital-api.onrender.com/api/health |
| Database | Neon (PostgreSQL) |

The API runs on a free instance that sleeps when idle: the first request after a pause can
take up to a minute. The landing page wakes it on load.

## Repository layout

```
backend/   Node.js + Express 5 + TypeScript REST API, PostgreSQL
client/    React 19 + TypeScript + Vite + Tailwind CSS
```

The two apps are independent: each has its own `package.json`, `.env-example` and build.

## Backend

Request path: **route + validation chain → controller → service → model**.

| Layer | Folder | Responsibility |
| --- | --- | --- |
| Routes | `routes/` | URL map, `express-validator` chains (shape of each field) |
| Middlewares | `middlewares/` | validation guard, rate limit, error → JSON |
| Controllers | `controllers/` | request wiring only: take validated input, call a service, shape the response |
| Services | `services/` | business rules: existence, availability, duplicates, transactions |
| Models | `models/` | SQL only |
| Migrations | `_system/db/migrations/` | plain SQL, run in file-name order |

```bash
cd backend
npm install
cp .env-example .env      # then fill in DB_* and CLIENT_URL
npm run migrate           # runs _system/db/migrations/*.sql in order (idempotent)
npm run dev               # http://localhost:5000
```

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Liveness probe |
| `GET` | `/api/missions` | Upcoming missions with cabin availability |
| `POST` | `/api/reservations` | Create a reservation |

## Client

```bash
cd client
npm install
cp .env-example .env      # VITE_API_URL
npm run dev               # http://localhost:3000
```

| Folder | What lives there |
| --- | --- |
| `src/sections/` | Pages and their sections: `landing/` (hero, journey, orbit, station, tiers, faq) and `reserve/` |
| `src/components/` | Reusable UI primitives; `Global_var.ts` holds routes, limits and shared constants |
| `src/content/` | All copy and static data — no strings are hard-coded in components |
| `src/services/` | The only place HTTP requests are made (`MissionService`, `ReservationService`) |
| `src/hooks/` | State and logic (`useReservationForm`, `useMissions`); components only render |
| `src/api/` | The axios instance and the error type every failed request is normalised to |

Motion respects `prefers-reduced-motion`: the scroll-driven journey is replaced by a static
layout. The 3D globe (three.js) is a separate chunk that is downloaded only when its section
approaches the viewport, pauses rendering when off screen, and falls back to a CSS poster
when WebGL is unavailable.

## Deployment

Three independent pieces:

1. **Database** — any hosted PostgreSQL (e.g. Neon). Copy host, database, user and password.
2. **API** — `render.yaml` is a Render Blueprint for `backend/`: it builds, runs the
   migrations and starts the server. Set `DB_*` and `CLIENT_URL` when prompted;
   `DB_SSL=true` and `TRUST_PROXY=1` are preset.
3. **Client** — a static build of `client/` (e.g. Vercel with Root Directory `client`;
   `client/vercel.json` holds the SPA rewrite). Set `VITE_API_URL` to
   `https://<api-host>/api` — it is inlined at build time, so redeploy after changing it.

A free API instance sleeps when idle, so the landing page pings `/api/health` on load to
wake it before the visitor reaches the form.

## Credits

Earth textures: NASA Blue Marble (public domain), downscaled to 2048 px WebP.
Fonts: Fraunces and Geist, self-hosted via Fontsource (SIL Open Font License).

See [AI_NOTES.md](AI_NOTES.md) for how the project was built with Claude.
