# Veyra Orbital

Launch website for **Veyra Orbital** — a fictional company selling week-long stays on a
private station in low Earth orbit. A cinematic landing page plus a "Reserve a seat" flow
backed by its own API.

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
cp .env-example .env      # then fill in DATABASE_URL and CLIENT_URL
# run the SQL files from _system/db/migrations/ against the database, in order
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
