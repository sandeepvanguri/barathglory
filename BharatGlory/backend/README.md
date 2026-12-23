# BharatGlory Backend API

Lightweight, zero-dependency Node.js (>=20) HTTP API powering the Contact Me form and public contact metadata for BharatGlory.

## Scripts

- `npm run dev` — start with `node --watch src/server.js`
- `npm start` — start normally
- `npm test` — run `node --test` integration tests

## Endpoints

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Returns server status and timestamp |
| `GET` | `/api/contact/info` | Public | Returns configured email, phone, and location |
| `POST` | `/api/contact` | Public | Validates, rate-limits, persists enquiries, returns reference code & `mailtoHref` |
| `GET` | `/api/contact` | Bearer (`ADMIN_API_KEY`) | Returns saved enquiries (disabled with `403` if key is unset) |

## Configuration

Copy `.env.example` to `.env` to override defaults:
- `PORT` (default `5000`)
- `HOST` (default `127.0.0.1`)
- `ALLOWED_ORIGINS` (default `http://localhost:3000,http://127.0.0.1:3000`)
- `CONTACT_EMAIL` / `CONTACT_PHONE` / `CONTACT_PHONE_HREF`
- `DATA_FILE` (default `data/enquiries.json`)
- `CONTACT_WEBHOOK_URL` (optional webhook target for new enquiries)
- `ADMIN_API_KEY` (optional bearer key enabling `GET /api/contact`)
