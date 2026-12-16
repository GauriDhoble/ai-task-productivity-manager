# TaskFlow AI: AI-Powered Task & Productivity Management System

A responsive full-stack web application to manage daily tasks, track progress and get AI-assisted planning.

Submitted to: [SyncSaS Technologies on GitHub]([PASTE-THEIR-GITHUB-ORG-LINK])

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Screenshots](#screenshots)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [Technical Decisions](#technical-decisions)
- [AI Feature (mock service)](#ai-feature-mock-service)
- [Setup and Installation](#setup-and-installation)
- [Environment Variables](#environment-variables)
- [How to Test the App](#how-to-test-the-app)
- [Documentation](#documentation)
- [AI Tools and External Services Used](#ai-tools-and-external-services-used)
- [Declaration](#declaration)

## Features

- User registration and login with JWT authentication and hashed passwords
- Create, view, update and delete tasks
- Priority, status, deadline and category for every task
- Search, filters (status, priority, category), sorting and pagination
- Dashboard with statistics (total, completed, in progress, overdue) and a progress bar
- Task detail page with a checkable step list
- AI assistance: generate a task description and break a task into smaller steps
- AI suggestions panel on the dashboard
- Settings page to update the name and change the password
- Loading skeletons, empty states and error states with retry
- Responsive layout for mobile and desktop

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), React Router, Context API, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB (Atlas or local), Mongoose |
| Auth and security | JWT, bcryptjs, express-validator, CORS |

## Screenshots

| | |
|---|---|
| ![Login](screenshots/login.png) | ![Dashboard](screenshots/dashboard.png) |
| ![All tasks](screenshots/tasks.png) | ![Task form with AI](screenshots/task-form-ai.png) |
| ![Task detail](screenshots/task-detail.png) | ![Mobile view](screenshots/mobile.png) |

## Project Structure

ai-task-productivity-manager/
├── client/                 React frontend
│   └── src/
│       ├── components/     reusable UI (TaskTable, TaskForm, TaskFilters, Skeleton, ...)
│       ├── pages/          Login, Register, Dashboard, Tasks, TaskDetail, Settings
│       ├── context/        AuthContext
│       ├── services/       API calls (api.js, authService, taskService, aiService)
│       └── utils/          date helpers
├── server/                 Express backend
│   ├── config/             database connection
│   ├── models/             User, Task
│   ├── controllers/        auth, task and ai logic
│   ├── routes/             API routes
│   ├── middleware/         JWT auth, validation, error handler
│   ├── services/           AI service (mock)
│   └── utils/              token generation
├── docs/                   API.md and DATABASE.md
├── screenshots/            application screenshots
└── .env.example            required environment variables (no secrets)

## Architecture


React page -> services (axios) -> Express route -> middleware (auth, validation)
           -> controller -> Mongoose model -> MongoDB


1. The React app talks to the backend only through the `services` layer. A shared axios instance adds the JWT token to every request.
2. Protected routes pass through `authMiddleware`, which verifies the token and loads the user.
3. Every task query includes the logged-in user's id, so a user can only read or change their own tasks.
4. Input validation (express-validator) and a central error handler return consistent JSON errors.
5. The React app keeps the logged-in user in `AuthContext`. `ProtectedRoute` redirects visitors without a valid session to the login page.

## Technical Decisions

- **Context API instead of Redux:** the only shared global state is the logged-in user, so Context is simpler and enough.
- **Services layer on the frontend:** components never call axios directly, so URLs and token handling live in one place.
- **Middleware on the backend:** authentication, validation and error handling are reusable and keep controllers small.
- **User-scoped queries:** private data is protected at the database query level, not only in the UI.
- **Password hashing with bcrypt and JWT sessions:** passwords are never stored in plain text and the API stays stateless.
- **Pagination and debounced search:** keeps the number of API calls and the response size small.
- **Secrets in environment variables:** `.env` files are git-ignored and `.env.example` documents every variable.
- **Mock AI behind a single file:** the AI provider can be swapped without touching routes or UI.

## AI Feature (mock service)

No external AI API key was used. The AI feature is a **documented mock, rule-based service** in `server/services/aiService.js`.

- `POST /api/ai/breakdown` reads the task title and description, matches keywords (for example api, design, write, study, deploy) and returns a matching list of actionable steps.
- `POST /api/ai/description` generates a short description from the title, category and priority.
- A short delay simulates AI processing so loading states are visible. API errors are handled in the UI with a retry option.

The mock is isolated in one file, so a real provider (for example Gemini or OpenAI) can replace it without changing routes or UI.

## Setup and Installation

**Prerequisites**

- Node.js 18 or newer and npm
- Git
- A MongoDB database: a free MongoDB Atlas cluster (connection string) or a local MongoDB installation

**1. Clone the repository**

bash
git clone https://github.com/GauriDhoble/ai-task-productivity-manager.git
cd ai-task-productivity-manager

**2. Set up the backend**

bash
cd server
npm install


Create a file named `.env` inside the `server` folder (copy the server values from `.env.example`) and fill in your own values:


PORT=5000
MONGO_URI=<your MongoDB connection string>
JWT_SECRET=<a long random string>
CLIENT_URL=http://localhost:5173
AI_PROVIDER=mock


Start the API:

bash
npm run dev


The terminal should show `MongoDB connected` and `Server running on port 5000`. Health check: `http://localhost:5000/api/health`.

**3. Set up the frontend** (in a new terminal)


cd client
npm install


Create a file named `.env` inside the `client` folder:


VITE_API_URL=http://localhost:5000/api


Start the app:


npm run dev


Open `http://localhost:5173`.

**MongoDB Atlas tip:** in Atlas, create a database user, add your IP (or `0.0.0.0/0` for testing) under Network Access, and use the connection string from Connect > Drivers. Use a simple password without special characters, or URL-encode it.

## Environment Variables

| Variable | Where | Description |
|---|---|---|
| `PORT` | server | API port (default 5000) |
| `MONGO_URI` | server | MongoDB connection string |
| `JWT_SECRET` | server | Long random string used to sign tokens |
| `CLIENT_URL` | server | Frontend URL allowed by CORS (no trailing slash) |
| `AI_PROVIDER` | server | `mock` (default) |
| `VITE_API_URL` | client | Backend base URL, for example `http://localhost:5000/api` |

Real values must never be committed. See `.env.example` for the template.

## How to Test the App

1. Open `http://localhost:5173` and click **Create an account**. Register with any name, email and a password of at least 8 characters.
2. On the dashboard, click **+ New task**. Enter a title such as `Build login API`, then try **Generate description** and **Suggest steps** and save the task.
3. Open **All tasks** to try search, the status, priority and category filters, sorting and pagination.
4. Click the eye icon on a task to open the detail page. Tick steps, ask AI for more steps, then try Edit and Delete.
5. Open **Settings** to change the name or password.
6. Stop the backend and refresh to see the error state, or search for a random word to see the empty state.
7. Resize the browser (or use the device toolbar in DevTools) to check the mobile layout.

## Documentation

- [API documentation](docs/API.md)
- [Database schema](docs/DATABASE.md)

## AI Tools and External Services Used

- [Claude (Anthropic): used as a coding and learning assistant. Replace this line and list every tool you actually used.]
- MongoDB (Atlas) for the database
- No external AI API is called by the application (mock AI service)

## Declaration

I confirm that this project was independently implemented by me. I used AI tools for guidance, and I understand and can explain the code I submitted.

[Gauri Dhoble], [16-12-2026]