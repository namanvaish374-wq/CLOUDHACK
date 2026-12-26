# CloudWise

CloudWise is a cloud cost estimation and service recommendation platform built for Cloud Hackathon 2026, Problem Statement 2. It models workload shape, compares deployment costs, simulates elastic capacity, and explains its rule-based recommendations.

## Features

- Responsive landing page and SaaS-style dashboard with light and dark themes.
- Workload templates for ERP, Food Delivery, College Portal, and Ecommerce, plus editable 24-hour traffic input.
- Rule-based IaaS, PaaS, or SaaS and public, private, or hybrid recommendations with reasons.
- Monthly cost breakdowns for IaaS, reserved IaaS, PaaS, SaaS, and on-premises.
- Elasticity simulation with hourly instance counts, scale delay, estimated savings, over-provisioning, and capacity breach hours.
- Recharts traffic, instance, cost comparison, and 36-month break-even views.
- Reserved and on-demand capacity mix estimate.
- Save, view, delete, and share scenarios. Browser print supports saving the estimate report as PDF.
- Zod validation on the client form and all input APIs.

## Requirements

- Node.js 20 or newer
- npm
- PostgreSQL database (Neon is supported)

## Installation

```bash
npm install
Copy-Item .env.example .env.local
```

Set `DATABASE_URL` in `.env.local` to a PostgreSQL connection string. Then initialize the schema and run locally:

```bash
npm run db:generate
npm run db:push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). `db:push` creates or updates the Prisma schema in the configured database. For an existing production database, review schema changes and use an appropriate migration workflow before applying them.

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes for scenario persistence | PostgreSQL connection URL; use the pooled Neon URL with SSL when appropriate. |

The estimation endpoint works without database access. Dashboard scenario persistence needs a reachable configured database.

## API

### `POST /api/estimate`

Accepts JSON with `name`, `users`, `storageGB`, `dataOutGB`, `needsOSControl`, `onCampus`, and a 24-item `trafficCurve` array. Each traffic point has `hour` from 0 to 23 and `requestsPerSecond`. Returns recommendation, cost breakdowns, chart series, elasticity results, and reserved mix. Invalid input returns HTTP 400 with validation details.

### `POST /api/scenario`

Accepts the estimate input fields and a calculated `recommendation` object. Saves a scenario and returns it with HTTP 201.

### `GET /api/scenario`

Returns the newest 100 saved scenarios.

### `GET /api/scenario/:id`

Returns one saved scenario, or HTTP 404 when the ID does not exist.

### `DELETE /api/scenario/:id`

Deletes one scenario and returns `{ "deleted": true }`, or HTTP 404 when it does not exist.

### `GET /api/health`

Returns `{ "problem": 2, "status": "ok" }`.

## Deployment to Vercel

1. Push this project to a Git provider and import it into Vercel.
2. Add `DATABASE_URL` to the Vercel project environment variables for the required environments.
3. Ensure the database schema is applied with `npm run db:push` from a trusted environment before using scenario persistence.
4. Deploy. The build script runs Prisma client generation before `next build`.

## Architecture

See [architecture.md](./architecture.md) for the system flow, Mermaid diagram, calculation assumptions, and recommendation rules.

## Folder structure

```text
app/                 App Router pages, layouts, error UI, and API routes
components/          Shared shell, theme, brand, and chart components
features/estimate/   Workload form and estimate report UI
hooks/               Shared React hooks
lib/                 Validation, Prisma client, estimation engine, and utilities
prisma/              PostgreSQL data model
public/              Static assets
services/            Client API service helpers
types/               Shared workload and estimate types
config.ts            Pricing and simulation configuration
```

## Pricing assumptions

Pricing, resource capacity, utilization, and scale delay are centralized in `config.ts`. The calculator uses the provided hackathon figures and a 730-hour month. Results are estimates for planning and should be compared with current provider quotes before procurement.
