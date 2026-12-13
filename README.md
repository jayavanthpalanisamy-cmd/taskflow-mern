# TaskFlow

A small MERN (MongoDB, Express, React, Node) task manager used as a sample codebase.

## Features
- Register / login with JWT authentication
- Projects that group tasks
- Tasks with status, priority and due date
- Protected routes on both API and UI

## Structure
```
taskflow/
├── server/                 Express + Mongoose API
│   └── src/
│       ├── server.js       entry point (connects DB, starts app)
│       ├── app.js          express app, middleware, route mounting
│       ├── config/db.js    MongoDB connection
│       ├── models/         User, Project, Task
│       ├── controllers/    authController, projectController, taskController
│       ├── routes/         authRoutes, projectRoutes, taskRoutes
│       ├── middleware/     auth (JWT), validate, errorHandler
│       └── utils/          generateToken, dateHelpers
└── client/                 React (Vite) frontend
    └── src/
        ├── main.jsx, App.jsx
        ├── api/client.js   axios instance with auth header
        ├── context/AuthContext.jsx
        ├── hooks/useTasks.js
        ├── pages/          Login, Register, Dashboard
        └── components/     ProtectedRoute, TaskForm, TaskList, TaskItem
```

## Run locally
Requires Node 18+ and a MongoDB instance (local or Atlas).

```bash
# API
cd server
cp .env.example .env     # set MONGO_URI and JWT_SECRET
npm install
npm run dev              # http://localhost:5000

# Frontend (new terminal)
cd client
npm install
npm run dev              # http://localhost:5173
```

## API overview
| Method | Route | Auth | Description |
|---|---|---|---|
| POST | /api/auth/register | no | Create account |
| POST | /api/auth/login | no | Log in, returns token |
| GET | /api/auth/me | yes | Current user |
| GET/POST | /api/projects | yes | List / create projects |
| PUT/DELETE | /api/projects/:id | yes | Update / delete project |
| GET/POST | /api/tasks | yes | List (filterable) / create tasks |
| PUT/DELETE | /api/tasks/:id | yes | Update / delete task |
| GET | /api/tasks/stats | yes | Counts by status and overdue |
