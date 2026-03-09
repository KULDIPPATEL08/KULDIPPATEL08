# Modern SaaS Student Attendance Management System

This repository contains a complete two-app solution:

- `backend/AttendanceApi`: ASP.NET Core Web API (.NET 8) with JWT auth and in-memory `List<T>` storage.
- `frontend`: Angular 18 dashboard styled for modern SaaS admin UX with Angular Material + Tailwind-ready styles.

## Features Implemented

- Hardcoded login (`admin` / `admin123`) with JWT token generation.
- Angular route guard + auth interceptor.
- Student management CRUD + search + bulk delete.
- Subject management CRUD.
- Attendance marking (present/absent/late) + mark-all-present.
- Report APIs with smart filtering and attendance % calculations.
- Report export (PDF/Excel).
- Analytics chart with Chart.js.
- LocalStorage persistence for frontend-side cached data.
- Responsive sidebar dashboard layout with dark/light toggle.
- Highlight low attendance (<75%).

## Run Backend

```bash
cd backend/AttendanceApi
dotnet restore
dotnet run
```

API base URL: `http://localhost:5000/api`

## Run Frontend

```bash
cd frontend
npm install
npm start
```

App URL: `http://localhost:4200`

## Key Endpoints

- `POST /api/auth/login`
- `GET|POST|PUT|DELETE /api/students`
- `POST /api/students/bulk-delete`
- `GET|POST|PUT|DELETE /api/subjects`
- `POST /api/attendance/mark`
- `GET /api/attendance/report`
- `GET /api/attendance/student/{id}`
