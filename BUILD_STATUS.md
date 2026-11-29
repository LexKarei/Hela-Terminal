# Hela build status

Blueprint: Afri Terminal guide, sections 13.1 to 13.9 (file structure) and 4.1 to 4.10 (design system).
Rename note: repo is `hela`, package scope `@hela/*`, Python package `hela_batch`, Go module `hela/api-gateway`. Everything else follows the guide verbatim.

Rule for resuming: find the first unchecked stage below, build it top to bottom, tick it, stop.

## Stages (hierarchical, root first)

- [x] **Stage 0. Root** README, Makefile, docker-compose, .env.example, .editorconfig, .gitignore, pnpm workspace, package.json, buf.work.yaml, 7 CI workflows
- [x] **Stage 1. packages/tokens** tokens.json, build.ts, generated dark.css, light.css, density.css, tokens.js, tokens.d.ts (section 4.1 to 4.4)
- [x] **Stage 2a. packages/config** eslint (no raw hex rule), prettier, tsconfig.base
- [ ] **Stage 2b. packages/ui primitives** Button, Tabs, Segmented, Chip, Badge, Tooltip, Dialog, Menu
- [ ] **Stage 2c. packages/ui table** DataTable, columns, useStickyColumns, rowModel, 6 cells (section 4.7)
- [ ] **Stage 2d. packages/ui charts and feedback** PriceChart, Sparkline, RangeBar, PercentileTrack, EmptyState, Skeleton, Toast
- [ ] **Stage 3. packages/function-codes** registry, fuzzy, parser (section 3 codes, core plus Afri codes)
- [ ] **Stage 4. apps/web scaffold** package.json, index.html, vite.config, tsconfig, playwright config, main.tsx, app/*, styles/*
- [ ] **Stage 5. apps/web shell** TopBar, CommandBar, FxBasisControl, LeftRail, NavTree, ActiveSecurityCard, WorkspaceTabs, RightDrawer, DrawerRail (section 4.5)
- [ ] **Stage 6. apps/web core** stores, realtime (worker, bus, codec), lib/*, command Palette, archetypes, QuoteHeader, widgets, mock data
- [ ] **Stage 7. apps/web pages** home, security, graphs, markets, afri, my
- [ ] **Stage 8. packages/data-client, i18n** then services/api-gateway (Go)
- [ ] **Stage 9. services/stream-engine (Rust), batch (Python), proto, api, db, infra, docs**

## Decisions made while building

- Light theme tokens not in the spec (bg.app, row.hairline, hover, disabled, warn) are marked derived in tokens.json. Verify contrast before freezing.
- Chrome (top bar, left rail) stays dark in both themes, as the spec states.
- Generated token files are committed (dist is unignored for packages/tokens) so the app runs before the first build.

## Where we stopped

Stage 2a complete. Next file to write: packages/ui/package.json, then primitives/Button.tsx.

## GitHub

Repo: https://github.com/LexKarei/Hela-Terminal. It already held a starter scaffold (commit Updates1). The upload bundle keeps that repo's pnpm 12.18.0 and Node 22, and leaves its .gitignore, .gitattributes, .editorconfig and pnpm-workspace.yaml alone. Generated token files in packages/tokens/dist are rebuilt by pnpm tokens:build and by CI, so they are not committed.
