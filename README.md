# GoldWorld Platform

Elegant full-stack web application featuring a React landing and dashboard experience backed by a Node.js API and MySQL database (port `3307`).

## Project structure

```
GoldWorld/
├── backend/      # Express API (authentication, orders, reporting)
├── frontend/     # Create React App UI (landing, auth, dashboard)
└── README.md
```

## Prerequisites

- Node.js 18+
- npm 9+
- MySQL server accessible on port **3307** (e.g., MySQL Workbench configuration)

## Backend setup

```powershell
cd backend
cp .env.example .env  # Update credentials if needed
npm install
npm run dev
```

The API will start on `http://localhost:5000`.

### Database initialization

Run the SQL script via MySQL Workbench (ensure connection uses port **3307**):

```sql
SOURCE sql/init.sql;
```

This creates the `goldworld` schema, application user, tables, and demo seed data.

## Frontend setup

```powershell
cd frontend
cp .env.example .env
npm install
npm start
```

The React app runs on `http://localhost:3000` and expects the backend at `http://localhost:5000`.

## Testing

- Backend unit tests (Node test runner):

```powershell
cd backend
npm test
```

- Frontend tests (React Testing Library):

```powershell
cd frontend
npm test
```

## Feature tour

- **Landing page**: hero section inspired by provided imagery with quick access to login/sign-up.
- **Authentication**: secure signup/login with hashed passwords and JWT-protected routes.
- **Dashboard**: sidebar navigation across Home, Products, Pending, Orders, Report, and Logout.
- **Products**: catalog with quick order form.
- **Pending & Orders**: tabular overview with status, totals, and timestamps.
- **Reports**: at-a-glance metrics plus order-status distribution visualization.

Feel free to tailor styling or extend business logic to match production needs.
