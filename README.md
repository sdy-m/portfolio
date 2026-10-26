# portfolio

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