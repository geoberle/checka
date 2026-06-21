.PHONY: dev build test test-ui supabase-start supabase-stop supabase-reset install clean dev-all

# Auto-detect Podman and set DOCKER_HOST if Docker isn't available
PODMAN_SOCKET := $(HOME)/.local/share/containers/podman/machine/podman.sock
ifeq (,$(shell command -v docker 2>/dev/null))
  ifneq (,$(shell command -v podman 2>/dev/null))
    export DOCKER_HOST ?= unix://$(PODMAN_SOCKET)
  endif
endif

dev:
	npx vite

build:
	npx tsc && npx vite build

test:
	npx playwright test

test-ui:
	npx playwright test --ui

install:
	npm install
	npx playwright install --with-deps chromium

clean:
	rm -rf dist node_modules

supabase-start:
	npx supabase start

supabase-stop:
	npx supabase stop

supabase-reset:
	npx supabase db reset

dev-all:
	npx supabase start & npx vite
