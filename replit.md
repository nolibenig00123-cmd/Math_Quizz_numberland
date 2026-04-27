# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

- `artifacts/number-land` — Number Land: fantasy-themed math learning website (React + Vite). Topics: Integers City, Fraction Village, Decimal Kingdom, with lessons, 30-question quizzes, daily quest, achievements, and ambient music. Per-device progress in localStorage. Mounted at `/`.
- `artifacts/api-server` — Express 5 API for class groups. Endpoints: `POST /api/groups` (teacher creates a class, returns access code + admin token), `GET /api/groups/{code}`, `PATCH /api/groups/{code}` (admin), `POST /api/groups/{code}/students` (student joins, returns session token), `GET /api/groups/{code}/dashboard` (admin), `POST /api/quiz-results`. Uses Drizzle + Postgres, Zod validation from OpenAPI codegen. Routes live in `artifacts/api-server/src/routes/`.

## Number Land class system

- Teacher flow: visit `/admin` → create a class → share the 6-char code. Admin tokens are stored per-device in `localStorage` under `number_land_admin_<code>`. Dashboard at `/admin/groups/:code` shows per-student best scores per quiz, attempts, average, and top score.
- Student flow: visit `/join` → enter access code → enter name → automatically signed in. Session token stored as `number_land_student`. Subsequent quiz submissions POST to `/api/quiz-results` (best-effort fire-and-forget).
- Schema: `lib/db/src/schema/groups.ts` defines `groupsTable`, `studentsTable`, `quizResultsTable`. Push schema changes with `pnpm --filter @workspace/db run push`.
- API contract is the source of truth in `lib/api-spec/openapi.yaml`. After edits, run `pnpm --filter @workspace/api-spec run codegen`.
