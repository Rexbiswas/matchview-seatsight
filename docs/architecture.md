# SeatSight Architecture

SeatSight is structured as a **modular monolith** on top of Next.js (App Router).

## High-Level Structure

- `src/app/` — Next.js App Router pages, layouts, and API route handlers (thin delivery layer).
- `src/modules/` — Isolated domain modules:
  - `fixtures` — Football match schedules, leagues, and teams.
  - `live` — Real-time scores, match events, and live updates.
  - `venues` — Stadium definitions, sections, and 3D seat maps.
  - `booking` — Seat selection, holds, and reservations.
  - `payments` — Checkout and payment processing.
  - `tickets` — Ticket issuance and verification.
  - `auth` — Authentication, sessions, and access control.
- `src/components/` — Shared UI components (`ui/`) and 3D React Three Fiber scenes (`three/`).
- `src/lib/` — Shared utilities and infrastructure helpers.
- `src/types/` — Shared cross-cutting TypeScript types.

## Module Boundary Rule

1. Every domain module exposes its public API exclusively through `src/modules/<module>/index.ts`.
2. Code outside a module must never import internal files from `src/modules/<module>/*`.
3. Boundaries are enforced statically via ESLint (`no-restricted-imports` in `eslint.config.mjs`).
