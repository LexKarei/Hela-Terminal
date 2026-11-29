# Hela

A friendlier terminal for African capital markets. NGX, JSE, EGX and NSE in one fast workspace, with local, USD and parallel FX on every number.

Positioning: TradingView charts plus Koyfin clarity, built for retail traders and advisors first, institutions later.

## Status

See [BUILD_STATUS.md](./BUILD_STATUS.md). It is the single source of truth for what exists and what is next.

## Layout

| Path | What lives there |
| --- | --- |
| `apps/web` | The terminal frontend (React, Vite, TypeScript) |
| `packages/tokens` | Design tokens, the source of truth for every colour, size and motion value |
| `packages/ui` | Tables, primitives, charts, feedback components |
| `packages/data-client` | Typed REST client and query keys |
| `packages/function-codes` | The function registry and command grammar |
| `packages/i18n` | Locale loading, number formatting, RTL helpers |
| `packages/config` | Shared ESLint, Prettier and tsconfig |
| `services/api-gateway` | Go (Fiber, pgx, JWT) REST gateway |
| `services/stream-engine` | Rust (Tokio) ingestion, FX engine, WebSocket broadcaster |
| `services/batch` | Python end of day and fundamentals tier |
| `proto` and `api` | Streaming and REST contracts |
| `db` | Migrations, seeds, TimescaleDB setup |
| `infra`, `tools`, `docs` | Infrastructure, developer tooling, decisions and runbooks |

## Run it

```bash
corepack enable
pnpm install
pnpm tokens:build     # generate CSS variables from packages/tokens
pnpm dev              # web app on http://localhost:5173
```

Full stack (Postgres, Timescale, NATS, Redis, mock feed):

```bash
cp .env.example .env
make up
```

## Rules that keep the repo healthy

1. Contracts first. Change proto or OpenAPI in its own commit.
2. No raw hex and no raw pixel values in components. Tokens only.
3. No money math on the client. The server converts, the client formats.
4. No floats for amounts in Go, Rust or Python. Decimals only.
5. Adapters are the only code that knows an exchange.
6. A new function code is one registry entry, one page file, one route.
7. Every adapter and loader ships with fixtures and a golden test.
