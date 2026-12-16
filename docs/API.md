# API Documentation

Base URL: `http://localhost:5000/api` (local) or the deployed backend URL.
Protected routes need the header `Authorization: Bearer <token>`.
Errors return JSON: `{ "message": "..." }` with status 400, 401, 404, 409 or 500.

## Auth

| Method | Endpoint | Auth | Body | Success |
|---|---|---|---|---|
| POST | `/auth/register` | No | `name`, `email`, `password` (min 8) | 201 `{ token, user }` |
| POST | `/auth/login` | No | `email`, `password` | 200 `{ token, user }` |
| GET | `/auth/me` | Yes | none | 200 `{ user }` |
| PUT | `/auth/profile` | Yes | `name` | 200 `{ user }` |
| PUT | `/auth/password` | Yes | `currentPassword`, `newPassword`, `confirmPassword` | 200 `{ message }` |

Errors: 409 email already registered, 401 invalid credentials, 400 validation or wrong current password.

## Tasks (all protected, user-scoped)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | List tasks. Query: `search`, `status`, `priority`, `category`, `sort` (`newest`, `oldest`, `deadline`, `title`), `page`, `limit` (max 50). Returns `{ tasks, total, page, pages }` |
| GET | `/tasks/stats` | Returns `{ total, done, inProgress, todo, overdue, progress }` |
| GET | `/tasks/categories` | Returns `[{ name, count }]` |
| GET | `/tasks/:id` | One task, 404 if not found or not yours |
| POST | `/tasks` | Create. Body: `title` (required), `description`, `priority`, `status`, `category`, `deadline`, `subtasks` |
| PUT | `/tasks/:id` | Update any of the same fields |
| DELETE | `/tasks/:id` | Delete, returns `{ message }` |

Example create request:

```json
POST /api/tasks
{ "title": "Build login API", "priority": "high", "category": "Backend", "deadline": "2026-12-20" }
```

## AI (protected)

| Method | Endpoint | Body | Response |
|---|---|---|---|
| POST | `/ai/breakdown` | `title` (required), `description` | `{ steps: [string], provider: "mock" }` |
| POST | `/ai/description` | `title` (required), `category`, `priority` | `{ description: string, provider: "mock" }` |

## Health

`GET /health` returns `{ "status": "ok" }`.