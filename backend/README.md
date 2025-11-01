Backend for Tobacco Farming Intelligence (Auth)

This is a Node.js + Express service providing OTP-based mobile authentication with JWT tokens and httpOnly cookies.

Endpoints:
- POST /api/auth/send-otp
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me
- POST /api/auth/logout

Environment variables (copy .env.example to .env):
- PORT=3000
- JWT_SECRET=change_this_development_secret
- JWT_EXPIRES=7d
- COOKIE_NAME=tfip_token
- COOKIE_DOMAIN=
- FRONTEND_ORIGIN=http://localhost:5173
- OTP_EXP_MINUTES=5

Run (Windows PowerShell):
- cd backend
- Copy-Item .env.example .env
- npm install
- npm run dev

Notes:
- Users are stored in backend/data/users.json; OTPs are in-memory.
- For production, use HTTPS, secure cookies, and a real database.
