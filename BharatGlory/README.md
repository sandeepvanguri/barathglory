# BharatGlory (Kashi Passage)

A spiritual travel web application exploring **Varanasi**, **Ayodhya**, **Prayagraj**, and **Sarnath** — built with a separated React + Vite frontend and a modular Node.js backend API.

## Project Structure

```text
BharatGlory/
├── frontend/                   # React 19 + Vite web application
│   ├── public/                 # Static public assets (favicon, icons)
│   ├── src/
│   │   ├── assets/             # Bundled images and vector assets
│   │   │   └── images/         # Varanasi, Ganga Aarti, and Sarnath photography
│   │   ├── components/
│   │   │   ├── common/         # Reusable UI primitives (Button, ActionLink, FormField, etc.)
│   │   │   ├── layout/         # Header & Footer
│   │   │   └── sections/       # Hero, Experience, Ritual, Places, Journeys, Contact
│   │   ├── data/               # Centralized site copy, navigation & contact defaults
│   │   ├── hooks/              # Custom hooks (useHeroParallax)
│   │   ├── services/           # Backend API client (contactApi.js)
│   │   ├── styles/             # Modular CSS (variables, global, layout, sections, responsive)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js          # Includes dev proxy: /api -> http://127.0.0.1:5000
│
├── backend/                    # Zero-dependency Node.js (>=20) HTTP API
│   ├── data/                   # JSON enquiry persistence (gitignored)
│   ├── src/
│   │   ├── config/             # Environment loader and configuration
│   │   ├── controllers/        # Contact & health route handlers
│   │   ├── middleware/         # CORS, security headers, rate limiting
│   │   ├── routes/             # API route dispatcher
│   │   ├── services/           # Atomic JSON store & optional webhook notification
│   │   ├── utils/              # HTTP helpers & input validators
│   │   ├── app.js              # Testable server factory
│   │   └── server.js           # Entry point with graceful shutdown
│   ├── tests/                  # Integration tests (node:test)
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
└── package.json                # Convenience scripts for both apps
```

## Getting Started

Run both frontend and backend together from `BharatGlory/`:

```bash
npm run dev
```

- Frontend: `http://localhost:3000`
- Backend API: `http://127.0.0.1:3000`

Press `Ctrl+C` to stop both servers.

Or run them separately if you prefer:

### 1. Start the Backend API

```bash
cd backend
cp .env.example .env   # Optional — sensible defaults are provided
npm run dev
```

The backend runs on `http://127.0.0.1:5000` with:
- `GET /api/health` — service health check
- `GET /api/contact/info` — public contact details (phone, email, location)
- `POST /api/contact` — validates and stores Contact Me enquiries (rate-limited, honeypot-protected)
- `GET /api/contact` — lists saved enquiries (requires `Authorization: Bearer <ADMIN_API_KEY>`)

### 2. Start the Frontend

In a second terminal:

```bash
cd frontend
npm install            # Only needed once if node_modules is not present
npm run dev
```

Open `http://localhost:3000`. Requests to `/api/*` are automatically proxied to the backend during development.

## Useful Commands (from `BharatGlory/`)

| Command | Description |
| --- | --- |
| `npm run dev:backend` | Run the backend API with watch mode |
| `npm run dev:frontend` | Run the Vite dev server |
| `npm run build` | Build the frontend for production (`frontend/dist`) |
| `npm run lint` | Lint the frontend with ESLint |
| `npm run test:backend` | Run backend integration tests |
| `npm run start:backend` | Start the backend server without watch mode |

## Contact Me Flow

Visitors can reach out in two ways:
1. **Direct Contact**: Clickable phone (`+91 99898 35981`) and email (`eshankmishra8@gmail.com`) links hydrated from `/api/contact/info`.
2. **Contact Form**: Submits validated enquiries to `POST /api/contact`, persists them atomically to `backend/data/enquiries.json`, returns a reference code (`BG-XXXXXX`), optionally forwards to `CONTACT_WEBHOOK_URL`, and provides a pre-filled email (`mailto:`) link as an alternative.
