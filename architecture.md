# CloudWise architecture

## Overview

CloudWise is a Next.js 15 App Router application. The browser collects workload inputs and calls a server route for validation and estimation. Saved scenarios are stored in PostgreSQL through Prisma. Estimate calculations are deterministic and use the shared pricing configuration in `config.ts`.

```mermaid
flowchart LR
  User[Browser user] --> UI[Next.js App Router UI]
  UI --> Form[React Hook Form + Zod]
  Form --> EstimateAPI[POST /api/estimate]
  EstimateAPI --> Validation[Server Zod validation]
  Validation --> Engine[Rule based recommendation + cost engine]
  Engine --> Charts[Estimate result and Recharts]
  Form --> ScenarioAPI[Scenario API routes]
  ScenarioAPI --> Prisma[Prisma ORM]
  Prisma --> Postgres[(Neon PostgreSQL)]
  UI --> Health[GET /api/health]
```

## Request flow

1. A workload can start from a built-in template or be entered manually, including all 24 hourly request values.
2. Client-side form validation gives immediate input feedback. API handlers validate again with the same Zod schema.
3. The estimate engine selects service and deployment models using explicit rules and calculates monthly component costs, instance requirements, reserved capacity, and chart series.
4. Saving posts the inputs and calculated recommendation to the scenario API. Prisma persists the record; the dashboard and scenario page read it back from PostgreSQL.

## Cost and elasticity assumptions

- All prices and capacity values are centralized in `config.ts` and expressed in INR.
- A 730-hour month, 70% target utilization, and 1-hour scale delay are used.
- Instance requirements are `ceil(requestsPerSecond / (capacity * targetUtilization))`, with at least one instance. The model uses the VM Medium capacity for the elastic IaaS scenario.
- Fixed provisioning uses the maximum hourly required instance count. Elastic provisioning applies the configured delay and reports hours where delayed capacity falls below demand.
- Storage and transfer are added to each model. SaaS compute is priced per user; on-prem compute amortizes capex over 36 months and includes monthly operations.
- These are the supplied hackathon assumptions, not live provider quotes.

## Recommendation rules

- OS control selects IaaS; otherwise a large user base selects SaaS, and other cases select PaaS.
- On-campus needs select private deployment. A high-user IaaS workload without an on-campus requirement selects hybrid. Other workloads select public.
- The UI shows the rules that caused the recommendation.

## Deployment

Vercel hosts the Next.js app and route handlers. Neon provides PostgreSQL. Set `DATABASE_URL`, install dependencies, generate the Prisma client, and apply the Prisma schema with `npm run db:push` before starting the app. See `README.md` for commands.
