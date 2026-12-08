# EverGift — Wedding Gift Registry

A full-stack React + Vite / Express / MongoDB starter. Folder names follow the requested convention:
- `server/` = frontend (React + Vite)
- `client/` = backend (Node + Express)

## Requirements
Node.js 18+ and MongoDB (local or Atlas).

## Setup
1. In the project root run `npm install` then `npm run install:all`.
2. Copy `client/.env.example` to `client/.env` and set `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`.
3. Copy `server/.env.example` to `server/.env` (defaults to the local API).
4. Run `npm run dev` from the root. Frontend: http://localhost:5173, API: http://localhost:5000.

## Demo flow
Register a couple account, sign in, add wishlist items. From a private/incognito window open Guest Registry and enter both the bride and groom full names. The lookup matches both complete registered names (case-insensitive); an incorrect pair displays a clear error message. Guests can reserve a whole gift or make a partial contribution. Contributions are recorded and immediately appear on the couple dashboard.

## Payments
The checkout currently uses a clearly labelled **demo payment confirmation** so the project can be presented and tested without payment credentials. It is NOT a real payment. To accept real money, configure a provider such as Razorpay: create orders on the backend, verify the provider signature on the backend, and only then mark contributions paid. Never trust a client-side success callback. Add Razorpay test/live keys to server environment and follow the provider's current integration documentation before launch.

## Important before production
Add email verification/password reset, rate limiting, stronger validation, HTTPS, privacy/consent copy, webhook reconciliation, refund handling, audit logs, image upload storage, and legal/payment compliance. Do not collect card details directly in this app.
