# Backend

Spring Boot 4 REST API for the portfolio, using Java 25, Spring Data JPA, Flyway, and MySQL 8.

## Setup

1. Start MySQL and use a database user that can create the configured database.
2. Copy `.env.example` to `.env` and set `DB_PASSWORD`, `JWT_SECRET` (at least 32 characters), and any optional administrator settings. Keep `.env` private and out of version control. All settings can also be supplied as environment variables.
3. From this directory, run:

```powershell
.\mvnw.cmd spring-boot:run
```

Flyway applies the versioned schema and seed data from `src/main/resources/db/migration` on startup.

When the `users` table is empty, the application can create an administrator from `ADMIN_USERNAME` and `ADMIN_PASSWORD` (12+ characters). To reset the administrator, delete the row from `users` and restart with the desired credentials.

## Endpoints

| Method | Path | Auth | Description |
| :--- | :--- | :--- | :--- |
| GET | `/api/profile` | Public | Profile, bio, and social links |
| GET | `/api/experiences` | Public | Work experience |
| GET | `/api/skills` | Public | Skills grouped by category |
| GET | `/api/projects` | Public | All projects |
| GET | `/api/projects/{slug}` | Public | Project case study |
| POST | `/api/contact` | Public | Submit a validated, rate-limited contact message |
| POST | `/api/auth/login` | Public | Exchange administrator credentials for a bearer JWT |
| PUT | `/api/admin/profile` | Admin | Update the profile |
| POST / PUT / DELETE | `/api/admin/projects[/{id}]` | Admin | Manage projects |
| POST / PUT / DELETE | `/api/admin/experiences[/{id}]` | Admin | Manage work experience |
| GET / POST / PUT / DELETE | `/api/admin/skill-categories[/{id}]` | Admin | Manage skill categories and skills |
| GET / PATCH / DELETE | `/api/admin/messages[/{id}[/read]]` | Admin | List messages, mark read/unread, and delete |

Administrator endpoints require `Authorization: Bearer <JWT>` with the `ADMIN` role. Everything not listed is denied.

## API documentation and health

- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`
- Health: `http://localhost:8080/actuator/health`

The OpenAPI document describes request and response DTOs, validation constraints, standard error responses, and bearer authentication for administrator operations.

## Security notes

- Keep database credentials, `JWT_SECRET`, and administrator credentials in environment variables or a private, git-ignored `.env` file. The checked-in `.env.example` files contain placeholders only.
- Administrator access uses short-lived, stateless HS256 bearer tokens. The frontend keeps the token in `sessionStorage`, which is cleared when its tab closes.
- Login and contact throttles are in-memory and apply per backend instance; they reset on restart and are not shared across multiple instances. They currently key on the servlet remote address, so forwarded client IPs are not resolved behind a reverse proxy; configure trusted proxy handling before relying on per-client limits in that topology.
- Error responses use a consistent shape and omit stack traces and database details.

## Configuration

| Variable | Default |
| :--- | :--- |
| `DB_HOST` / `DB_PORT` / `DB_NAME` | `localhost` / `3306` / `portfolio` |
| `DB_USERNAME` / `DB_PASSWORD` | `personalproject` / *(required)* |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:4200` |
| `JWT_SECRET` | *(required, 32+ characters)* |
| `JWT_EXPIRY_MINUTES` | `60` |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` | `admin` / *(unset: no admin is created)* |
| `LOGIN_RATE_LIMIT_MAX_FAILURES` / `LOGIN_RATE_LIMIT_WINDOW_MINUTES` | `5` / `15` |
| `CONTACT_RATE_LIMIT_MAX` / `CONTACT_RATE_LIMIT_WINDOW_MINUTES` | `5` / `60` |

## Tests

The Maven verification (`.\mvnw.cmd verify`) loads the application context and requires MySQL to be reachable. Use a separate database so Flyway and test setup do not touch regular portfolio data:

```powershell
$env:DB_NAME = "portfolio_test"
.\mvnw.cmd verify
```

The configured MySQL user must be able to create the test database. It remains available after the test run; remove it separately only when you are certain it contains no data you need.
