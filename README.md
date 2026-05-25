# Therapy Booking System

Monorepo for a therapy booking product with a client-facing frontend, Supabase configuration, and space for backend services.

## Current Scope

The frontend prototype is focused on a calmer, more approachable booking experience for people seeking therapy. The current flow includes:

- a welcome screen with a consent form
- a short intake questionnaire
- a therapist directory with hardcoded data
- therapist detail pages with qualifications, reviews, and therapist notes

## Repository Structure

```text
therapy-booking-system/
├── therapy-booking-app/   # Expo frontend app
├── therapy-booking-api/   # Backend service placeholder
├── supabase/              # Local Supabase config and migrations
├── docker-compose.yml     # Root frontend container setup
├── Makefile               # Common local commands
└── package.json           # Root dev dependency management
```

## Requirements

- Node.js and npm
- Docker Desktop
- Supabase CLI

## Environment Setup

Create `therapy-booking-app/.env` using the values from [.env.example](/Users/phi/Documents/GitHub/therapy-booking-system/.env.example):

```env
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=
```

## Running The Frontend

### Local npm

```bash
cd therapy-booking-app
npm install
npm start
```

### Docker

From the repo root:

```bash
make up
```

The root [docker-compose.yml](/Users/phi/Documents/GitHub/therapy-booking-system/docker-compose.yml) runs the Expo app container and mounts `therapy-booking-app/` for development.

## Useful Commands

From the repo root:

```bash
make up
make down
make rebuild
make logs
make frontend-web
make frontend-tunnel
make supabase-start
make supabase-stop
make supabase-status
make migration name=create_example
make db-reset
make db-push
```

## Supabase

Supabase project files live in [supabase](/Users/phi/Documents/GitHub/therapy-booking-system/supabase). The repo currently includes:

- local config in [supabase/config.toml](/Users/phi/Documents/GitHub/therapy-booking-system/supabase/config.toml)
- migrations such as [20260525075639_therapist_table.sql](/Users/phi/Documents/GitHub/therapy-booking-system/supabase/migrations/20260525075639_therapist_table.sql)

## Frontend Notes

The UI lives in [therapy-booking-app](/Users/phi/Documents/GitHub/therapy-booking-system/therapy-booking-app). The booking prototype uses:

- Expo Router for navigation
- reusable booking components in `src/components/booking`
- shared design tokens and styles in `src/features/booking/booking-theme.ts`
- hardcoded therapist and intake data in `src/features/booking/data.ts`

## Status

- Frontend: active prototype
- Supabase: local config and migration setup present
- Backend: folder exists, implementation not started yet
