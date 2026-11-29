.PHONY: up down logs test gen seed web lint

up:        ## start the local stack
	docker compose up -d

down:      ## stop the local stack
	docker compose down

logs:      ## tail service logs
	docker compose logs -f --tail=100

web:       ## run the web app only
	pnpm --filter @hela/web dev

test:      ## run every test suite that exists
	pnpm -r test --if-present
	@if [ -f services/api-gateway/go.mod ]; then cd services/api-gateway && go test ./...; fi
	@if [ -f services/stream-engine/Cargo.toml ]; then cd services/stream-engine && cargo test; fi

lint:
	pnpm -r lint --if-present

gen:       ## regenerate tokens and contract types
	pnpm tokens:build
	@if command -v buf >/dev/null; then buf generate; fi

seed:      ## load seed data into the local database
	@for f in db/seeds/*.sql; do [ -f "$$f" ] && docker compose exec -T postgres psql -U hela -d hela -f - < "$$f"; done || true
