<p align="center">
<img src='https://www.pearshadow.com/_next/image?url=%2Flogo%2Flogo-1.png&w=384&q=75' width='300'style="margin-right: 2rem;">
  <img
    src="https://cdn.brandfetch.io/id5_eOiB6T/w/800/h/206/theme/dark/logo.png?c=1dxbfHSJFAPEGdCLU4o5B"
    alt="Docker"
    width="250"
  />
</p>

# Docker Demo: A Fullstack Todo App

A simple fullstack todo application built to demonstrate Docker containerization best practices. Built with **Vue.js**, **Node.js + Express**, and **PostgreSQL**, orchestrated with **Docker Compose**.

---

## Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Vue.js 3, served by Nginx |
| Backend | Node.js, Express |
| Database | PostgreSQL |
| Containerization | Docker, Docker Compose |

---

## Project Structure

```
docker-demo/
├── backend/
│   ├── src/
│   │   ├── index.js        # App entry point
│   │   ├── routes.js       # API route handlers
│   │   └── db.js           # PostgreSQL connection & init
│   ├── .dockerignore
│   ├── .env                # Local environment variables (not committed)
│   ├── .env.example        # Environment variable template
│   ├── Dockerfile          # Multi-stage Node.js Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   └── App.vue         # Main Vue component
│   ├── .dockerignore
│   ├── Dockerfile          # Multi-stage Vue + Nginx Dockerfile
│   ├── nginx.conf          # Nginx config with API proxy
│   └── package.json
├── docker-compose.yml      # Multi-container orchestration
├── Makefile                # Convenience commands
└── .gitignore
```

---

## Prerequisites

### Running locally (non-Docker)
- Node.js v20+
- PostgreSQL running locally
- npm

### Running with Docker
- Docker Desktop

That's it.

---

## Running Locally (Without Docker)

### 1. Set up the database

```bash
psql postgres
```
```sql
CREATE ROLE postgres WITH SUPERUSER LOGIN PASSWORD 'postgres';
CREATE DATABASE dockerdemo;
\q
```

### 2. Configure environment

```bash
cp backend/.env.example backend/.env
```

Fill in your values in `backend/.env`:
```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=dockerdemo
DB_USER=postgres
DB_PASSWORD=postgres
```

### 3. Install dependencies

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 4. Start the app

```bash
# In one terminal
cd backend && npm run dev

# In another terminal
cd frontend && npm run dev
```

Frontend runs at `http://localhost:5173`  
Backend runs at `http://localhost:3000`

---

## Running with Docker

### Build all images

```bash
make build
```

### Start all containers

```bash
make up
```

App is available at `http://localhost:8080`

### View logs

```bash
make logs
```

### Stop all containers

```bash
make down
```

### Stop and wipe all data (including database volume)

```bash
make clean
```

---

## Makefile Reference

| Command | Description |
|---------|-------------|
| `make build` | Build all Docker images |
| `make up` | Start all containers |
| `make down` | Stop all containers |
| `make restart` | Stop, rebuild, and start |
| `make logs` | Follow logs from all containers |
| `make ps` | List running containers |
| `make clean` | Stop containers, remove volumes and images |

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/items` | Get all items |
| POST | `/api/items` | Create an item (`{ "text": "..." }`) |
| DELETE | `/api/items/:id` | Delete an item |

---

## Docker Architecture

[![](https://mermaid.ink/img/pako:eNpVkstO6zAQhl_FmhVISU8uzqUWYhFCV1zFOSwORsitTVJI7MpxxKXquzNJaAWzsf_RN7_Ho9nCykgFDJ4b87aqhXXkb8E11wSj75R94PAPD3LUmJVoatM5lgd5cMzhcY91_bKyYlMTrRzi0qxelfWlas2QeTP2dYTJdyzOEVpYo53S8mRp_5xeVWv9TtD3F1cMXCHQbI9hp7OXjrA4CH6jZYFoKZxYik6N7A02Wll1d3tBWELj6ICj2b7v--uLhyMOV6JVktybpm-n2s1U2z1JdORw_PhzHsT3T_ELU2JxPsriWxaTLItJlgVKf3gGPKjsWgJ7Fk2nPGiVbcWgYTugHFytWsWB4VWKYV5c77BoI_R_Y1pgzvZYZk1f1QeTfoP9qXItcPjtIWvxg8qemV47YGGYpqMLsC28A4toOMsimqXhPI3yeZBGHnwA8-ksp1GSzvMoD-KY0mznwef4cDDL8zhLMpom4ZyGiQdKrp2xl9PWjMuz-wLT9azz?type=png)](https://mermaid.live/edit#pako:eNpVkstO6zAQhl_FmhVISU8uzqUWYhFCV1zFOSwORsitTVJI7MpxxKXquzNJaAWzsf_RN7_Ho9nCykgFDJ4b87aqhXXkb8E11wSj75R94PAPD3LUmJVoatM5lgd5cMzhcY91_bKyYlMTrRzi0qxelfWlas2QeTP2dYTJdyzOEVpYo53S8mRp_5xeVWv9TtD3F1cMXCHQbI9hp7OXjrA4CH6jZYFoKZxYik6N7A02Wll1d3tBWELj6ICj2b7v--uLhyMOV6JVktybpm-n2s1U2z1JdORw_PhzHsT3T_ELU2JxPsriWxaTLItJlgVKf3gGPKjsWgJ7Fk2nPGiVbcWgYTugHFytWsWB4VWKYV5c77BoI_R_Y1pgzvZYZk1f1QeTfoP9qXItcPjtIWvxg8qemV47YGGYpqMLsC28A4toOMsimqXhPI3yeZBGHnwA8-ksp1GSzvMoD-KY0mznwef4cDDL8zhLMpom4ZyGiQdKrp2xl9PWjMuz-wLT9azz)

- **frontend** is the only service exposed to the host (port 8080)
- **backend** and **db** are only reachable within the Docker network
- Services communicate by name — Docker handles DNS internally
- The named volume `postgres_data` persists database data across restarts

---

## Key Docker Concepts Demonstrated

- **Multi-stage builds** — smaller, cleaner production images
- **Layer caching** — `package.json` copied before source for faster rebuilds
- **`.dockerignore`** — prevents `node_modules` and `.env` from entering images
- **Named volumes** — database persistence across container lifecycles
- **Service discovery** — containers communicate by service name, not IP
- **Health checks** — backend waits for database to be ready before starting
- **depends_on with condition** — proper startup ordering
- **Non-root user** — backend runs as `node` user for security

---

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Backend server port | `3000` |
| `DB_HOST` | PostgreSQL host | `localhost` (local) / `db` (Docker) |
| `DB_PORT` | PostgreSQL port | `5432` |
| `DB_NAME` | Database name | `dockerdemo` |
| `DB_USER` | Database user | `postgres` |
| `DB_PASSWORD` | Database password | `postgres` |

> ⚠️ Never commit `.env` files. Use `.env.example` as a template.

---

## Follow-up Resources

- [Docker Documentation](https://docs.docker.com)
- [Docker Compose Reference](https://docs.docker.com/compose/)
- [Node.js Docker Best Practices](https://github.com/nodejs/docker-node/blob/main/docs/BestPractices.md)
- [Nginx Configuration Guide](https://nginx.org/en/docs/)

---

*This project is part of a Docker containerization presentation.*