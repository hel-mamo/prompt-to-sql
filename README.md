# Prompt-to-SQL

Prompt-to-SQL is a full-stack application that turns natural-language questions into PostgreSQL queries, executes them against a database you choose, and stores query history and bookmarks.

The web interface supports PostgreSQL connection testing, AI-generated SQL, editable SQL, result tables, saved queries, query history, Google sign-in, and English/Arabic localization.

## Technology

- **Frontend:** Next.js 16, React 19, Tailwind CSS, NextAuth
- **Backend:** FastAPI, SQLAlchemy, Pydantic
- **Database:** PostgreSQL 17
- **AI:** OpenRouter Chat Completions API
- **Development tools:** Docker Compose, pgAdmin

## Features

- Connect to and test a PostgreSQL database
- Inspect the target schema and generate SQL from plain language
- Review the generated query before execution
- Execute SQL through the API with server-side read-only validation
- View query results in a table
- Receive an AI explanation when query execution fails
- Browse query history and save frequently used queries
- Sign in with Google
- Switch between English and Arabic layouts

> The backend validates generated SQL against prohibited write operations before executing it.

## Architecture

```text
Browser
  |
  | Next.js / NextAuth
  v
Frontend :3000 ----> Backend API :8000
                         |
                         +--> Target PostgreSQL database
                         |
                         +--> OpenRouter AI API
                         |
                         +--> querymind_app PostgreSQL database
                                    (history and saved queries)
```

## Quick Start with Docker

### 1. Create the environment file

From the repository root:

```bash
cp .env.example .env
```

Set at least `OPENROUTER_API_KEY`.

```dotenv
OPENROUTER_API_KEY=your-openrouter-api-key
AUTH_SECRET=replace-with-a-long-random-string

# Optional Google sign-in
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

Generate a stable NextAuth secret if needed:

```bash
openssl rand -base64 32
```

### 2. Start the stack

```bash
docker compose up --build
```

### 3. Open the application

| Service | URL |
| --- | --- |
| Web interface | http://localhost:3000 |
| Backend API | http://localhost:8000 |
| Interactive API docs | http://localhost:8000/docs |
| pgAdmin | http://localhost:5050 |
| PostgreSQL | `localhost:5432` |

PostgreSQL and pgAdmin use the development credentials below:

```text
Host: postgres (inside Docker) or localhost (from your machine)
Port: 5432
Username: postgres
Password: postgres
Database: postgres

pgAdmin email: admin@example.com
pgAdmin password: admin
```

The Compose setup creates a `sample_sales_db` database automatically. The backend also creates a separate `querymind_app` database for query history and saved queries.

## Connect a Database

In the web interface:

1. Enter the database host and port.
2. Enter the database name and PostgreSQL credentials.
3. Test the connection.
4. Connect and enter a natural-language question.

Examples of database host values:

| Environment | Host |
| --- | --- |
| PostgreSQL service in the Compose network | `postgres` |
| PostgreSQL running on the host machine | `host.docker.internal` |
| Public or remote PostgreSQL server | The server hostname or IP |

For example, connect to the built-in database with:

```text
Host: postgres
Port: 5432
Database: postgres
Username: postgres
Password: postgres
```

## Environment Variables

Configure these values in a root `.env` file for Docker.

| Variable | Required | Purpose |
| --- | --- | --- |
| `OPENROUTER_API_KEY` | Yes for AI features | OpenRouter API authentication |
| `AUTH_SECRET` | Recommended | Secret used by NextAuth |
| `GOOGLE_CLIENT_ID` | Optional | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Optional | Google OAuth client secret |
| `DATABASE_URL` | Local backend | SQLAlchemy PostgreSQL connection URL |
| `ALLOWED_ORIGINS` | Local backend | Comma-separated frontend origins |
| `NEXT_PUBLIC_API_URL` | Optional frontend | FastAPI base URL; defaults to `http://localhost:8000` |

For Docker Compose, `DATABASE_URL` and `ALLOWED_ORIGINS` are configured in `docker-compose.yml`. The root `.env` values are used for OpenRouter and NextAuth.

## Google Sign-In

Google OAuth is optional. To enable it:

1. Create an OAuth 2.0 Web application in Google Cloud Console.
2. Add `http://localhost:3000/api/auth/callback/google` as an authorized redirect URI.
3. Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `.env`.
4. Recreate the containers:

```bash
docker compose up --build
```

Set `AUTH_SECRET` to a stable value so login sessions do not change unexpectedly.

## Local Development without Docker

### Backend

Create a PostgreSQL database and set `DATABASE_URL` in the root `.env` or `backend/.env`.

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python main.py
```

The backend starts at `http://localhost:8000`. API documentation is available at `http://localhost:8000/docs`.

Example backend environment:

```dotenv
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/postgres
ALLOWED_ORIGINS=http://localhost:3000
OPENROUTER_API_KEY=your-openrouter-api-key
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend starts at `http://localhost:3000`. By default it calls `http://localhost:8000`; set `NEXT_PUBLIC_API_URL` to override that URL.

## API Overview

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/health` | Check backend and application database connectivity |
| `POST` | `/ai/test` | Test the OpenRouter integration |
| `POST` | `/database/test` | Test a target PostgreSQL connection |
| `POST` | `/database/schema` | Extract a target database schema |
| `POST` | `/sql/generate` | Generate SQL from a question and database schema |
| `POST` | `/sql/execute` | Generate, validate, and execute SQL |
| `GET` | `/queries/history` | Fetch query history |
| `GET` | `/queries/saved` | Fetch saved queries |
| `POST` | `/queries/{id}/save` | Save or name a query |
| `DELETE` | `/queries/{id}/save` | Remove a query bookmark |

Full request and response schemas are available in the interactive FastAPI documentation.

## Useful Commands

```bash
# Start or rebuild the stack
docker compose up --build

# Run in the background
docker compose up --build -d

# Stop the stack
docker compose down

# Stop the stack and remove PostgreSQL data
docker compose down -v

# View service logs
docker compose logs -f backend
docker compose logs -f frontend

# Run frontend lint
cd frontend && npm run lint

# Build the frontend for production
cd frontend && npm run build
```

## Project Structure

```text
.
├── backend/
│   ├── core/             # Database and application configuration
│   ├── models/           # Query history ORM models
│   ├── schemas/          # API request and response models
│   ├── services/         # Schema, SQL, OpenRouter, and connection services
│   └── main.py           # FastAPI application and routes
├── docker/
│   └── init/             # PostgreSQL initialization scripts
├── frontend/
│   ├── app/              # Next.js pages and authentication routes
│   ├── components/       # UI components
│   ├── lib/              # Authentication and localization
│   └── services/         # Backend API client
├── docker-compose.yml
├── .env.example
└── SETUP.md
```

## Troubleshooting

### Frontend cannot reach the backend

- Confirm the backend is running at `http://localhost:8000`.
- Open `http://localhost:8000/health`.
- For a custom API URL, set `NEXT_PUBLIC_API_URL` before starting Next.js.

### CORS errors

- Docker Compose allows `http://localhost:3000` by default.
- For another frontend origin, set `ALLOWED_ORIGINS` to a comma-separated list of origins.

### AI generation fails

- Confirm `OPENROUTER_API_KEY` is set.
- Check backend logs with `docker compose logs -f backend`.
- Test the integration from `POST /ai/test` in the API docs.

### Google sign-in does not work

- Confirm both Google OAuth variables are set.
- Verify the redirect URI is `http://localhost:3000/api/auth/callback/google`.
- Set a stable `AUTH_SECRET`.

### Database connection fails

- When connecting from inside Docker, use service names or container-reachable hostnames instead of `localhost`.
- Confirm the target database is running and its credentials allow remote connections.
- For a database on the host machine, try `host.docker.internal`.
