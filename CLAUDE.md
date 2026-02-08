# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## RPG Engine — Кросс-платформенный движок для текстовых ролевых игр

**Overview:** A text-based multiplayer RPG engine with AI dungeon master support. Players customize formulas, attributes, entities, and the entire rule system through the UI.

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | React 18 + TypeScript, Vite, Tailwind CSS |
| State Management | Zustand |
| Backend | Node.js + Express, TypeScript |
| Real-time | Socket.io |
| Database | PostgreSQL (planned), Prisma ORM (planned) |
| Cache | Redis (planned) |
| AI | Anthropic SDK |
| Package Manager | pnpm workspaces (monorepo) |

## Development Commands

**Root level (pnpm):**
- `pnpm dev` — Start web dev server (Vite)
- `pnpm dev:server` — Start backend dev server (tsx watch)
- `pnpm build` — Build all packages
- `pnpm lint` — Lint all packages
- `pnpm typecheck` — Type-check all packages
- `pnpm run.bat` (Windows) — Start both server and web in separate windows

**Individual packages:**
- `pnpm --filter @dungoner/web dev` — Web app only
- `pnpm --filter @dungoner/server dev` — Server only

**Build outputs:**
- Server: `dist/index.js` (run with `pnpm start` in server dir)
- Web: `dist/` (Vite output)

## Architecture Overview

### Monorepo Structure

```
apps/
  web/               # React client (Vite PWA)
    src/
      components/    # Reusable UI components
      features/      # Feature-specific modules (game, editor, lobby, character)
      stores/        # Zustand state stores
      services/      # API/WebSocket client logic
      lib/           # Utilities and helpers
      types/         # TypeScript interfaces
  server/            # Express backend
    src/
      index.ts       # Entry point
      routes/        # API endpoint handlers
      storage/       # Data persistence layer
packages/
  core/              # Shared game logic (dice, formulas, rules)
    src/
      dice.ts        # Dice rolling system
  shared/            # Common utilities and constants
    src/
      constants.ts   # Shared constants
```

### Key Architectural Patterns

1. **Monorepo with pnpm workspaces** — Shared packages (`@dungoner/core`, `@dungoner/shared`) are imported by apps
2. **Separation of concerns** — Frontend state (Zustand) separate from backend business logic
3. **Dice/Formula engine in `@dungoner/core`** — Reusable across backend and frontend
4. **Dynamic configuration** — Game rules, formulas, and attributes are stored and customizable, not hardcoded
5. **WebSocket ready** — Socket.io infrastructure for real-time multiplayer (configured but may be in development)

## Development Principles

- **Modularity:** Break everything into reusable, composable elements for scalability
- **Dynamic configuration:** All game values (formulas, attributes, entities) should reference variables/config, never hardcoded
- **Mobile-first UI:** Design with Android screens in mind
- **REST+WebSocket:** Extensible API design for integrations

## Important Notes

- **TypeScript mandatory:** All source files use TypeScript; run `pnpm typecheck` before commits
- **Linting:** Frontend linting via ESLint; run `pnpm lint` to check
- **Module resolution:** Use `@dungoner/core` and `@dungoner/shared` for imports from packages
- **Development workflow:** Start server and web together with `pnpm dev:server` (in one terminal) and `pnpm dev` (in another), or use `run.bat` on Windows for both in separate windows