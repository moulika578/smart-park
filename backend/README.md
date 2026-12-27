# Smart Parking API

## Setup

1. Copy `.env.example` to `.env` and set a unique `JWT_SECRET` and a strong `ADMIN_PASSWORD`.
2. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` for the administrator account. On startup, the configured values are applied to the existing administrator account, or used to create it on first startup.
3. For local demos only, set `NODE_ENV=development` and `DEV_USER_LOGIN=true`. This enables user login with a username and vehicle type without email verification. Do not enable this mode in production.
4. Install dependencies with `npm install`, then start the API with `npm run dev`.

Demo accounts have the `user` role and cannot use admin access. Keep `.env` private and never commit it.
