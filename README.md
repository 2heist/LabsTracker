# LabsTracker

A study tracker for courses and lab assignments, with built-in spaced repetition. Track your courses, break them into steps, and get reminded to review what you have already completed after 1, 3, 7 and 14 days.

**Live demo:** [https://labstracker.vercel.app/](https://labstracker.vercel.app/)

> The backend runs on a free tier and may take about a minute to wake up on the first request.

## Screenshots

![Main Page](docs/screen1.png)
![Course with steps](docs/screen2.png)

## Features

- Create, rename and delete courses
- Add steps to a course with an optional note and resource link; edit or delete them
- Mark steps as done, and see course progress update automatically
- **Spaced repetition:** completing a step schedules reviews after 1, 3, 7 and 14 days; the "Review today" block shows what is due
- Input validation on both the client and the server
- Loading and error states for every request
- Course filters (in progress / completed)

## Tech stack

| Layer    | Tools                                  |
| -------- | -------------------------------------- |
| Frontend | React, TypeScript, Vite, Tailwind CSS  |
| Backend  | Node.js, Express, TypeScript, Zod      |
| Database | PostgreSQL (`pg`, plain SQL)           |
| Hosting  | Vercel (frontend), Render (backend), Neon (database) |

## How spaced repetition works

When a step is marked as completed, the server creates four review records with due dates at +1, +3, +7 and +14 days. The `GET /reviews/today` endpoint returns every unfinished review that is due today or overdue. Unchecking a step removes its pending reviews. The scheduling logic lives in a separate pure function, so it can be unit tested without a database.

## Project structure

```
LabsTracker/
├── frontend/              React app
│   └── src/
│       ├── api/           API client
│       └── components/
├── backend/               Express API
│   └── src/
│       ├── db/            pool and schema.sql
│       ├── routes/
│       ├── controllers/
│       ├── services/
│       ├── repositories/
│       └── schemas/       Zod schemas
└── docker-compose.yml     local PostgreSQL + pgAdmin
```

The backend is layered: routes → controllers → services → repositories. Controllers handle HTTP and validation, services hold business logic, and repositories contain only SQL.

## API

| Method | Endpoint                | Description                              |
| ------ | ----------------------- | ---------------------------------------- |
| GET    | `/courses`              | List courses                             |
| POST   | `/courses`              | Create a course                          |
| PATCH  | `/courses/:id`          | Rename a course                          |
| DELETE | `/courses/:id`          | Delete a course with its steps           |
| GET    | `/courses/:id/steps`    | List steps of a course                   |
| POST   | `/courses/:id/steps`    | Add a step                               |
| PATCH  | `/steps/:id`            | Update a step                            |
| PATCH  | `/steps/:id/toggle`     | Mark a step as done or not done          |
| DELETE | `/steps/:id`            | Delete a step                            |
| GET    | `/reviews/today`        | Reviews that are due                     |
| PATCH  | `/reviews/:id/done`     | Mark a review as done                    |

## Run locally

Requirements: Node.js 20+, Docker.

```bash
# 1. Database
docker compose up -d
docker compose exec -T db psql -U tracker -d labs_tracker < backend/src/db/schema.sql

# 2. Backend
cd backend
cp .env.example .env
npm install
npm run dev

# 3. Frontend (in a second terminal)
cd frontend
npm install
npm run dev
```

On Windows PowerShell, apply the schema with:

```powershell
Get-Content backend/src/db/schema.sql -Raw | docker compose exec -T db psql -U tracker -d labs_tracker
```

### Environment variables

`backend/.env`

```
DATABASE_URL=postgres://tracker:tracker@localhost:5432/labs_tracker
FRONTEND_URL=http://localhost:5173
```

`frontend/.env`

```
VITE_API_URL=http://localhost:3000
```

## Tests

```bash
cd backend
npm test
```

## What I would add next

- Authentication and per-user data
- Show step and course names in the review list
- Forecast of course completion date based on current pace