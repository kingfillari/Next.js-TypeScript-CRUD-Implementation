# Fullstack CRUD Application

A modern full-stack CRUD (Create, Read, Update, Delete) application using Next.js 14 (App Router) for the frontend and an Express + TypeScript API backed by MongoDB. This repository contains everything to run and develop the frontend and backend locally or with Docker.

## Quick links
- Frontend (dev): http://localhost:3000
- Backend API (dev): http://localhost:5000
- Health check: http://localhost:5000/api/health

## Tech stack
- Frontend: Next.js 14, React, TypeScript, Tailwind CSS
- Backend: Node.js, Express, TypeScript, Mongoose (MongoDB)
- Tools: Docker, Docker Compose, concurrently, ts-node-dev

## Project layout

- `backend/` — Express API (TypeScript)
- `frontend/` — Next.js app (TypeScript)
- `docker-compose.yml` — optional Docker setup to run services together

## Prerequisites

- Node.js v18+ and npm
- MongoDB (local or Atlas) or Docker Desktop if using containers

## Local development (recommended)

From the repository root you can use the convenience scripts:

1. Install dependencies for all packages:

```bash
npm run install-all
```

2. Start both backend and frontend in development mode (uses `concurrently`):

```bash
npm run dev
```

This runs the backend on port `5000` and the frontend on port `3000` by default.

Manual per-service commands:

Backend

```bash
cd backend
npm install
# Create a .env file with at least:
# MONGODB_URI=mongodb://localhost:27017/crud_db
# PORT=5000
# NODE_ENV=development
npm run dev
```

Frontend

```bash
cd frontend
npm install
# Create .env.local with at least:
# NEXT_PUBLIC_API_URL=http://localhost:5000/api
npm run dev
```

## Docker (optional)

If you prefer Docker, start everything with Docker Compose:

```bash
docker-compose up --build
```

Stop containers with:

```bash
docker-compose down
```

When using Docker Compose, the MongoDB service is reachable at `mongodb://mongodb:27017/crud_db` from other containers.

## Environment variables

- Backend (`backend/.env`):
  - `MONGODB_URI` (e.g. `mongodb://localhost:27017/crud_db`)
  - `PORT` (default: `5000`)
  - `NODE_ENV` (development|production)

- Frontend (`frontend/.env.local`):
  - `NEXT_PUBLIC_API_URL` (e.g. `http://localhost:5000/api`)

## Useful scripts (from repo root)

- `npm run install-all` — install root, backend, and frontend dependencies
- `npm run dev` — run backend and frontend concurrently for development
- `npm run build` — build backend and frontend
- `npm run docker:up` — start Docker Compose (same as `docker-compose up --build`)

You can also run `npm run backend` and `npm run frontend` individually from the repo root.

## API (summary)

Base URL (dev): `http://localhost:5000/api`

- `GET  /api/items` — get all items
- `POST /api/items` — create item (body: `{ name, description, price, category }`)
- `PUT  /api/items/:id` — update item
- `DELETE /api/items/:id` — remove item
- `GET  /api/health` — health check

Example curl (health):

```bash
curl http://localhost:5000/api/health
```

## Troubleshooting

- If MongoDB connection fails: ensure `mongod` is running or your `MONGODB_URI` is correct.
- If port `5000` is in use: change `PORT` in `backend/.env` or stop the conflicting process.
- If frontend cannot reach backend: confirm `NEXT_PUBLIC_API_URL` and backend URL, and check CORS (backend allows `http://localhost:3000`).

## Contributing

- Fork the repo and create a feature branch
- Make changes and open a pull request

## License

This project is licensed under the MIT License.

---

If you'd like, I can also add short developer notes (linting, testing, or CI hints) or tailor the README for a deployment target (Vercel/Heroku/Docker). 


