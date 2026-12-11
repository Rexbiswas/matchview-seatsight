# SeatSight

Football fixtures, live scores, and an interactive 3D stadium seat picker.

## Tech Stack

- **Framework**: Next.js (App Router), TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **3D Rendering**: Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
- **Validation**: Zod (`src/lib/env/`)
- **Linting & Testing**: ESLint (module boundary & `process.env` rules), Vitest
- **Architecture**: Modular Monolith (`src/modules/*`)

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app, and `GET /api/health` for `{ "status": "ok", "environment": "..." }`.

## Environment Variables

Environment variables are validated at startup/build via Zod in:
- `src/lib/env/client.ts` (`NEXT_PUBLIC_*` only)
- `src/lib/env/server.ts` (server-only, guarded by `"server-only"`)

All other files are prohibited from reading `process.env` directly (enforced by ESLint).

### 1. Local (`.env.local`)
Copy `.env.example` to `.env.local` (gitignored):
- `NEXT_PUBLIC_APP_URL=http://localhost:3000`
- Optional until Phase 1: `FOOTBALL_API_KEY`, `DATABASE_URL`, `REDIS_URL`.

### 2. Preview (Vercel Preview Deployments)
Configure in **Vercel Project Settings -> Environment Variables** scoped to **Preview** (never reuse production keys or databases):
- `NEXT_PUBLIC_APP_URL`: your preview URL (e.g., `https://preview.seatsight.example` or Vercel preview domain)
- `FOOTBALL_API_KEY`: sandbox / non-production key
- `DATABASE_URL`: staging/preview PostgreSQL connection string
- `REDIS_URL`: staging/preview Redis connection string

### 3. Production (Vercel Production Deployments)
Configure in **Vercel Project Settings -> Environment Variables** scoped to **Production** using dedicated production credentials:
- `NEXT_PUBLIC_APP_URL`: your production domain (e.g., `https://seatsight.example`)
- `FOOTBALL_API_KEY`: production API key
- `DATABASE_URL`: production PostgreSQL connection string
- `REDIS_URL`: production Redis connection string

## Secret Scanning (Gitleaks Pre-Commit Hook)

Install `gitleaks` and point Git to `.githooks`:

```bash
# Windows
winget install Gitleaks.Gitleaks

# macOS
brew install gitleaks

# Enable the repository pre-commit hook
git config core.hooksPath .githooks
```

Every `git commit` will run `gitleaks git --pre-commit --staged --verbose --redact` and block staged secrets.

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run start` — Start production server
- `npm run lint` — Run ESLint (module boundaries + `process.env` restriction)
- `npm test` — Run Vitest unit tests

## Documentation

See [docs/architecture.md](docs/architecture.md) for the modular monolith structure and boundary rules.
