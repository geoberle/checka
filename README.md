# Checka

AI-powered daily learning app for kids (11-16). Built on [Matt Pocock's teach skill](https://github.com/mattpocock/skills/tree/main/skills/productivity/teach) pedagogy.

See [CONTEXT.md](./CONTEXT.md) for domain language. See [Issue #1](https://github.com/geoberle/checka/issues/1) for full PRD.

## Local Dev Setup

### Prerequisites

- Node.js 20+
- Docker (for Supabase)

### Quick Start

```bash
make install        # npm install + Playwright browsers
make dev            # Start Vite dev server (localhost:5173)
make supabase-start # Start local Supabase (requires Docker)
make dev-all        # Both at once
```

### Testing

```bash
make test           # Run Playwright tests (headless)
make test-ui        # Run Playwright tests (interactive UI)
```

### All Makefile Targets

| Target | Description |
|--------|-------------|
| `make install` | Install dependencies + Playwright browsers |
| `make dev` | Start Vite dev server |
| `make build` | Production build |
| `make test` | Run Playwright tests headless |
| `make test-ui` | Run Playwright tests in UI mode |
| `make supabase-start` | Start local Supabase |
| `make supabase-stop` | Stop local Supabase |
| `make supabase-reset` | Reset DB (apply migrations + seed) |
| `make dev-all` | Start Supabase + Vite together |
| `make clean` | Remove dist/ and node_modules/ |

## Project Structure

```
src/
├── admin/          # Admin views (missions, approvals, learner progress)
├── learner/        # Learner views (daily queue, lessons)
├── shared/         # Shared components (app shell, layout)
└── i18n/           # Translations (German-first, English-ready)
```
