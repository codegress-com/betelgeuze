PYTHON ?= python3
.DEFAULT_GOAL := help

.PHONY: help doctor install run demo build lint test docs security-check license-check verify
help:
	@$(PYTHON) bin/betelgeuze --help
	@echo "Development: make doctor install run demo build lint test docs security-check license-check verify"

doctor:
	@$(PYTHON) -c 'import sys; sys.exit("Python 3.9 or later is required") if sys.version_info < (3, 9) else None'
	@node -e 'if (process.versions.node.split(".")[0] !== "22") throw new Error("Node.js 22 is required")'
	@npm --version
	@git --version

install: doctor
	$(MAKE) -C starter install

run demo build security-check license-check:
	$(MAKE) -C starter $@

lint:
	$(PYTHON) -m compileall -q betelgeuze
	git diff --check
	git diff --cached --check
	$(MAKE) -C starter lint

test:
	$(PYTHON) -m unittest discover -s tests -p test_workflow.py -v
	$(MAKE) -C starter test

docs:
	$(PYTHON) -m unittest discover -s tests -p test_docs.py -v

verify: doctor
	$(MAKE) lint
	$(MAKE) build
	$(MAKE) test
	$(MAKE) docs
