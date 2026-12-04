PYTHON ?= python3
WEB_PORT ?= 3000
DB_PORT ?= 8090
PREVIEW_PORTS = --web-port $(WEB_PORT) --db-port $(DB_PORT)

.PHONY: install run demo verify lint build test
install:
	npm ci
	$(PYTHON) scripts/install-pocketbase.py

run:
	$(PYTHON) scripts/run.py $(PREVIEW_PORTS)

demo:
	$(PYTHON) scripts/run.py --demo $(PREVIEW_PORTS)

lint:
	npm run lint
	npm run typecheck

build:
	npm run build

test:
	npx playwright install chromium
	npm test

verify:
	$(MAKE) lint
	$(MAKE) build
	$(MAKE) test

.PHONY: security-check license-check
security-check:
	npm audit --audit-level=moderate

license-check:
	node scripts/check-licenses.mjs $(LICENSE_FLAGS)
