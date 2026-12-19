# Developer Portfolio — Mohamad Sadiy

**Live Site:** [https://portfolio.sdyworks.com](https://portfolio.sdyworks.com)

A dual-target developer portfolio showcasing **Angular 22**, **Java 25 / Spring Boot 4**, **MySQL 8 (Flyway)**, and a **Cloudflare Pages + D1 + Resend** static/serverless deployment mode — featuring case studies for [Alur](https://alur.sdyworks.com), enterprise multi-portal UI standardization, and this application's architecture.

## Architecture

- **Frontend:** Angular 22 SPA in `frontend/`
- **Backend:** Java 25 / Spring Boot 4 REST API in `backend/`
- **Database:** MySQL 8, with schema changes managed by Flyway
- **API documentation:** Swagger UI at `/swagger-ui.html` and OpenAPI JSON at `/v3/api-docs` on the backend

The frontend communicates with the backend over JSON REST endpoints. Public portfolio reads and contact submission are unauthenticated; administrator operations use stateless bearer JWT authentication.

## Local development and quality checks

See [backend/README.md](backend/README.md) and [frontend/README.md](frontend/README.md) for setup and configuration details. For a local frontend development server:

```powershell
Set-Location frontend
npm ci
npm start
```

Run frontend tests and create its production build:

```powershell
Set-Location frontend
npm test
npm run build
```

Backend verification requires a reachable MySQL instance. Use a separate database for tests as described in [backend/README.md](backend/README.md):

```powershell
Set-Location backend
$env:DB_NAME = "portfolio_test"
.\mvnw.cmd verify
```

## Run locally with Docker

### Prerequisites

- Docker Desktop for Windows, using the Linux/WSL 2 backend
- Docker Compose v2 (`docker compose`)

Start Docker Desktop, then open PowerShell in the project root and confirm Docker is ready:

```powershell
docker --version
docker compose version
docker info
```

### Configure and start

Create the local environment file and replace every `change-me...` value with a private value before starting:

```powershell
Copy-Item .env.example .env
```

Edit `.env` and set `DB_PASSWORD`, `DB_ROOT_PASSWORD`, `JWT_SECRET` (at least 32 characters), and `ADMIN_PASSWORD` (at least 12 characters). The sample values are placeholders, not production credentials. `APP_PORT` defaults to `8080`; change it if that port is already in use.

Build and start the database, backend, and frontend:

```powershell
docker compose up --build -d
docker compose ps
docker compose logs -f
```

Open [http://localhost:8080](http://localhost:8080) (or the port configured in `APP_PORT`). The frontend proxies `/api` requests to the backend. The backend starts after MySQL is healthy, and the frontend starts after the backend health check passes. The database is persisted in the `mysql_data` volume.

Stop the stack while keeping the database:

```powershell
docker compose down
```

To remove the database data as well, use `docker compose down -v`. This permanently deletes the local database volume.

## Deploy to Cloudflare Pages (Free Tier)

The `frontend/` application can also auto-deploy from GitHub (`sdy-m/portfolio`) to Cloudflare Pages on the free tier without running the Java/MySQL backend. In this mode (`build:cloudflare`), public portfolio pages read static JSON from `frontend/public/data/*.json`, the admin area is disabled, and `POST /api/contact` is handled by the Cloudflare Pages Function in [frontend/functions/api/contact.ts](frontend/functions/api/contact.ts).

### 1. Cloudflare Pages project settings

Connect `sdy-m/portfolio` in the Cloudflare Dashboard (**Workers & Pages -> Create -> Pages -> Connect to Git**) with:

- **Root directory:** `frontend`
- **Build command:** `npm run build:cloudflare`
- **Build output directory:** `dist/frontend/browser`
- **Build watch paths:** `frontend/**`
- **Environment variable:** `NODE_VERSION` = `24`

### 2. D1 database binding (`DB`)

1. Create a Cloudflare D1 database (for example `portfolio-db`) in the Cloudflare Dashboard.
2. Run the schema in [frontend/cloudflare/d1-schema.sql](frontend/cloudflare/d1-schema.sql) against the database (via the D1 Console or `wrangler d1 execute`).
3. In your Pages project (**Settings -> Bindings**), bind the D1 database to variable name `DB` for both **Production** and **Preview**.

### 3. Resend email forwarding & rate-limit variables

Verify your domain (`sdyworks.com`) in Resend, then add these environment variables in your Pages project (**Settings -> Variables and Secrets**) for Production (and Preview if desired):

- `RESEND_API_KEY` *(Secret)* — Resend API key
- `CONTACT_NOTIFY_TO` — Destination email address for contact inquiries
- `CONTACT_NOTIFY_FROM` — Verified sender address (e.g. `Portfolio Contact <contact@sdyworks.com>`)
- `CONTACT_RATE_LIMIT_MAX` *(Optional, default `5`)* — Max contact submissions per IP per window
- `CONTACT_RATE_LIMIT_WINDOW_MINUTES` *(Optional, default `60`)* — Rate-limit window in minutes

### 4. Updating static portfolio content

Edit the JSON files in `frontend/public/data/` (`profile.json`, `experiences.json`, `skills.json`, `projects.json`) and push to GitHub to trigger an automatic Cloudflare Pages deployment.