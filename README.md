# Event Ticket Booking System

A full-stack application for discovering events, booking tickets, and managing event inventory.

## Features

- Search upcoming events by name, venue, or category.
- Register, sign in, and manage an authenticated session.
- Book and cancel event tickets.
- Administer events: create, update, delete, and add available seats.
- Browse event and booking information in a responsive React interface.

## Screenshots

### Sign-in page

![EventHub sign-in page](./frontend/public/screenshots/login.png)

### Event dashboard

![EventHub event dashboard](./frontend/public/screenshots/events-dashboard.png)

## Technology

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Redux Toolkit
- **Backend:** Node.js, Express, TypeScript, Mongoose
- **Database:** MongoDB
- **Authentication:** JWTs in HTTP-only cookies
- **Deployment:** Vercel frontend with a Render API backend

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- MongoDB (local or hosted)

## Run locally

### 1. Configure and start the backend

Create `backend/.env` with your local MongoDB connection and a private JWT secret:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/event_ticket_booking
JWT_SECRET=replace-with-a-long-random-secret
NODE_ENV=development
```

In a terminal:

```powershell
cd backend
npm install
npm run dev
```

The API is then available at `http://localhost:3000`. Keep the backend running.

### 2. Configure and start the frontend

In a second terminal, create `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

Then run:

```powershell
cd frontend
npm install
npm run dev
```

Open the Vite URL printed in the terminal, normally `http://localhost:5173`.

### Environment variable notes

| Variable | Used by | Description |
| --- | --- | --- |
| `PORT` | Backend | Port for the Express server; hosting providers may supply this automatically. |
| `MONGO_URI` | Backend | MongoDB connection string. |
| `JWT_SECRET` | Backend | Private key used to sign authentication tokens. |
| `NODE_ENV` | Backend | Set to `production` in production to enable secure cookies. |
| `VITE_API_URL` | Frontend | Optional API base URL. Set locally to `http://localhost:3000/api`. |

Never commit `.env` files or put secrets in `VITE_` variables; Vite exposes those values in the browser bundle.

## Build and run for production

The backend `start` script runs compiled JavaScript. Build before starting it:

```powershell
cd backend
npm install
npm run build
npm start
```

Build the frontend with:

```powershell
cd frontend
npm install
npm run build
```

The production frontend uses [`frontend/vercel.json`](./frontend/vercel.json) to rewrite `/api/*` requests to the Render backend and route other paths to the SPA. Leave `VITE_API_URL` unset in Vercel so the same-origin rewrite is used. After changing environment variables or deploying a new cookie configuration, sign in again to receive fresh cookies.

## Test report

**Run date:** 2026-12-13

| Check | Command | Result |
| --- | --- | --- |
| Backend TypeScript build | `cd backend; npm run build` | **PASS** |
| Frontend production build | `cd frontend; npm run build` | **PASS** |
| Frontend ESLint | `cd frontend; npm run lint` | **FAIL** — 5 errors |
| Backend automated tests | `cd backend; npm test` | **NOT CONFIGURED** — the script is a placeholder and exits with an error |
| Frontend automated tests | — | **NOT CONFIGURED** — no test script is defined |

The backend and frontend builds completed successfully. No application-specific unit or integration test suite is currently configured, so there are no behavioral test cases to report as passing.

The frontend lint check currently reports:

- `frontend/src/layout/PublicLayout.tsx:5` — explicit `any` type.
- `frontend/src/pages/BookingPage.tsx:29` and `:51` — unused expressions.
- `frontend/src/pages/CreateEvent.tsx:202` and `frontend/src/pages/UpdateEvent.tsx:258` — `Date.now()` is flagged by the React purity rule.

## Accounts and roles

> **Demo accounts:password(pass@123)**
    Admin: admin@gmail.com
    User: user@gmail.com
    

For regular use, sign up through the application to create a user account.

## API overview

All API routes are prefixed with `/api`.

| Area | Routes |
| --- | --- |
| Authentication | `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `GET /auth/getme` |
| Events | `GET /events`, `GET /events/search?query=...`, `GET /events/:id`, `POST /events` |
| Event administration | `PUT /events/:id`, `DELETE /events/:id`, `POST /events/:id/add-seats` |
| Bookings | `GET /bookings/me`, `POST /events/:id/book`, `POST /bookings/:id/cancel` |

Event, booking, and administration routes require authentication. Creating, updating, deleting events, and adding seats require an admin account.

## My AI Usage

### AI tools used

I used **ChatGPT** and **GitHub Copilot in VS Code** (through the Copilot SDK). I used ChatGPT for UI ideas and brainstorming, and Copilot to assist with code exploration, implementation, and validation.

### How I used AI

- I used ChatGPT to brainstorm UI ideas and explore possible design approaches for the application.
- I used Copilot to explore the existing React frontend and Express backend before making changes.
- I used it to help connect the navbar event search to the existing backend search route, and to update event-category support across the UI.
- I used it to implement and refine admin event deletion and additive seat management, including checking that the UI reflected backend results.
- I used it to diagnose authentication routing and deployment configuration issues, including the Vercel API rewrite.
- I used it to draft project documentation and clarify comments, then ran builds and focused lint checks to validate code changes.

### Reflection

ChatGPT helped me generate and compare UI ideas during brainstorming, while Copilot helped me trace behavior across frontend services, routes, controllers, and models and make implementation work more efficient. I reviewed AI suggestions against the existing code and used builds and focused lint checks to validate code changes. AI was a useful aid for design exploration and development, but not a substitute for testing or review.
