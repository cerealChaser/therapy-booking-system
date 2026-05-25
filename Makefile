.PHONY: up down build rebuild logs clean \
	frontend frontend-web frontend-tunnel \
	supabase-init supabase-start supabase-stop supabase-status \
	migration db-reset db-push

up:
	docker compose up

build:
	docker compose build

rebuild:
	docker compose up --build

down:
	docker compose down

logs:
	docker compose logs -f

clean:
	docker compose down -v

frontend:
	docker compose up frontend

frontend-web:
	docker compose run --rm --service-ports frontend npx expo start --web

frontend-tunnel:
	docker compose run --rm --service-ports frontend npx expo start --tunnel

supabase-init:
	npx supabase init

supabase-start:
	npx supabase start

supabase-stop:
	npx supabase stop

supabase-status:
	npx supabase status

migration:
	npx supabase migration new $(name)

db-reset:
	npx supabase db reset

db-push:
	npx supabase db push