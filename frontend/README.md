# Tobacco Farming Intelligence – Frontend

React (Vite, JavaScript) frontend for the Tobacco Farming Intelligence Platform. This repo contains the Login and Register modules with mobile-number OTP flow and mock API support.

## Quick start

1. Copy env and install deps

```bash
copy .env.example .env
npm install
npm run dev
```

The app starts at http://localhost:5173.

## Environment

- `VITE_API_BASE_URL` – backend API base URL (default `http://localhost:3000`).
- `VITE_USE_MOCK_API` – set `true` to use local mock auth (OTP = 123456), or `false` to hit backend endpoints `/api/auth/send-otp`, `/api/auth/login`, `/api/auth/register`.

## Structure

- `src/pages/Login.jsx` – Login with mobile + OTP
- `src/pages/Register.jsx` – Register with name, mobile, location + OTP
- `src/services/authService.js` – Mockable auth service (switch by env)
- `src/context/AuthContext.jsx` – Session management
- `src/components/common/*` – Reusable UI primitives

## Backend integration

When backend is ready, set `VITE_USE_MOCK_API=false` and ensure the following endpoints exist:

- `POST /api/auth/send-otp` { mobile }
- `POST /api/auth/login` { mobile, otp }
- `POST /api/auth/register` { name, mobile, location, otp }
- `GET /api/auth/me` (optional)

Tokens should be standard Bearer JWT in `Authorization` header. On success, return `{ token, user }`.
