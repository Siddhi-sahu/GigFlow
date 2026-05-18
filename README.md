# Smart Leads Dashboard

A MERN + TypeScript lead management dashboard for the Full Stack Internship assignment.

## What Is Implemented

- JWT authentication with registration, login, protected routes, bcrypt password hashing, and auth middleware.
- Role-based access control with `admin` and `sales` users.
- Lead CRUD with fields for name, email, status, source, creator, and timestamps.
- Sales users only see and manage their own leads; admins can see all leads and delete leads.
- Combined backend filters for status, source, name/email search, and latest/oldest sorting.
- Backend pagination with a fixed maximum of 10 records per page and response metadata.
- Debounced frontend search.
- CSV export that respects the active status/source/search/sort filters.
- Responsive React + TypeScript + Tailwind dashboard with loading, empty, error, and form validation states.
- Dark mode toggle.
- Centralized backend error handling and request validation.
- Docker setup for MongoDB, backend, and frontend.

## Requirements

- Node.js 20+
- npm
- MongoDB, or Docker Desktop for the containerized setup

## Local Setup

1. Create the backend env file:

```bash
cp backend/.env.example backend/.env
```

2. Install dependencies:

```bash
cd backend
npm install
cd ../frontend
npm install
```

3. Start MongoDB locally, then run the backend:

```bash
cd backend
npm run dev
```

4. In a second terminal, run the frontend:

```bash
cd frontend
npm start
```

The app opens at `http://localhost:3000` and the API runs at `http://localhost:8000/api`.

## Docker Setup

Run the complete stack:

```bash
docker compose up --build
```

- Frontend: `http://localhost:3000`
- Backend health check: `http://localhost:8000/api/health`
- MongoDB: `localhost:27017`

## How To Test Manually

1. Register an admin user from the register page.
2. Add a few leads with different statuses and sources.
3. Confirm filters work together, for example status `Qualified`, source `Instagram`, and a search term.
4. Change sorting between latest and oldest.
5. Create more than 10 leads and verify pagination.
6. Export CSV and confirm it contains the currently filtered set.
7. Register a sales user and confirm that user only sees their own leads and cannot delete leads.
8. Toggle dark mode from the header or auth screens.

## Verification Commands

```bash
cd backend && npm run build
cd frontend && npm run build
```

## Documentation

API documentation is available in [API_DOCS.md](./API_DOCS.md).
