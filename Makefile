.DEFAULT_GOAL := check
.PHONY: check vendor-check lint format-check deadcode content build test typecheck go-test govulncheck npm-audit security

# vendor/ holds shared tooling snapshots, not Go dependency vendoring, so the
# module is read with vendoring off and module edits disabled, as CI does.
export GOFLAGS := -mod=readonly
export GOWORK := off

# Build, test and scan with the Go release go.mod names rather than whatever
# newer one is installed: govulncheck judges the standard library by the
# toolchain that runs it, so a newer local Go hides advisories CI reports.
export GOTOOLCHAIN := go$(shell sed -n 's/^go //p' go.mod)

# The shared quality targets (hooks, tools, secrets, osv, workflow-audit, sast)
# arrive from the contracts repository as a checksummed snapshot; `make inputs`
# in the backend refreshes it, and nothing edits it here.
# sast: the community rules for Go, TypeScript, JavaScript and browser
# JavaScript, and the Unicode (bidirectional text) rule for the code, JSON and
# YAML. quality.mk skips every vendor/ directory, so the shared UI under
# web/vendor/ is left to the repository that produces it.
QUALITY_COMMUNITY_RULES := go/lang/security go/lang/correctness \
	typescript/lang/security typescript/lang/correctness \
	javascript/lang/security javascript/lang/correctness javascript/browser/security \
	generic/unicode/security
include vendor/quality/quality.mk

security: secrets workflow-audit osv npm-audit govulncheck sast

# The whole gate: what to run before a pull request, and what CI runs.
check: vendor-check lint format-check deadcode content build test typecheck go-test security

node_modules: package.json package-lock.json
	npm ci --no-audit --no-fund
	@touch $@

vendor-check:
	node vendor-check.mjs

# golangci-lint (.golangci.yml) over the Go module, under the GOFLAGS exported
# above, then ESLint's recommended JavaScript, TypeScript and React Hooks rules
# (eslint.config.js) over web/, the tests and the scripts.
lint: node_modules golangci
	npx --no-install eslint --max-warnings 0 .

# Prettier (.prettierrc.json) over every file .prettierignore leaves in;
# `npx prettier --write .` applies it.
format-check: node_modules
	npx --no-install prettier --check .

# Knip (knip.config.ts): files nothing imports, unused exports and
# dependencies, and dependencies used but not declared.
deadcode: node_modules knip

# Public page, metadata, link and boundary checks.
content: node_modules
	npm run check:content

build: node_modules
	npm run build

test: node_modules
	npm test

typecheck: node_modules
	npm run check

# Assets are built first: the Go tests assert the rendered output.
go-test: build
	go test ./... -count=1

govulncheck:
	go run golang.org/x/vuln/cmd/govulncheck@v1.8.0 ./...

npm-audit:
	npm audit --audit-level=moderate --package-lock-only
