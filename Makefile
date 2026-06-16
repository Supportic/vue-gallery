.SILENT:
.ONESHELL:
SHELL = /bin/bash
.SHELLFLAGS := -eu -o pipefail -c
MAKEFLAGS += --no-print-directory
MAKEFLAGS += --warn-undefined-variables

NODE_SH_EXEC = docker compose exec node sh
SERVER_SH_EXEC = docker compose exec server sh
NPM_RUN = docker compose run --rm --entrypoint npm node-run

config:
	docker compose config

shell:
	$(NODE_SH_EXEC)
shell-server:
	$(SERVER_SH_EXEC)

dev-logs:
	docker compose logs -f node
server-logs:
	docker compose logs -f server

start:
	docker compose up -d node server
stop:
	docker compose stop
down:
	docker compose down
restart: down start
erase:
	docker compose down -v --rmi all

install: install-precondition install-container install-deps
rebuild: install-container

install-precondition:
	@if [ ! -f .env ]; then\
		echo "Copy and adjust values .env.sample => .env";\
		exit 1;\
	fi

install-container:
	docker compose build --pull node
	docker compose up -d node server
	@docker rmi $$(docker images -q -f "dangling=true" -f "label=autodelete=true") 2> /dev/null || true

install-deps:
	[ -f app/backend/package-lock.json ] && $(NPM_RUN) clean-install --prefix backend || true
	[ -f app/frontend/package-lock.json ] && $(NPM_RUN) clean-install --prefix frontend || true

update:
	[ -f app/backend/package.json ] && $(NPM_RUN) update --prefix backend || true
	[ -f app/frontend/package.json ] && $(NPM_RUN) update --prefix frontend || true
