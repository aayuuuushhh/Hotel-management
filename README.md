# Aurelian Grand

**A luxury hotel discovery and reservation platform based in Kathmandu, Nepal.**

Aurelian Grand is a full-stack MERN project for exploring hotel rooms and experiences, checking availability, and creating reservations. The guest-facing site is built with React and Vite; the API uses Express, MongoDB, and Mongoose.

## Highlights

- Responsive hotel landing page, experiences, contact details, and room catalogue.
- Eight room and suite offerings with descriptions, facilities, capacities, and nightly rates.
- Date and guest selection with room availability checks.
- Server-side reservation validation, availability checks, and price calculation.
- Booking confirmation page and email confirmations with SMTP retry handling.
- Kathmandu-specific hotel details and Himalayan room views.

## Technology

| Area | Stack |
| --- | --- |
| Frontend | React, Vite, React Router, Framer Motion |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Validation | Zod |
| Email | Nodemailer |

## Repository layout

```text
aurelian-grand/
├── backend/
│   ├── src/
│   │   ├── config/       # Database and environment configuration
│   │   ├── controllers/  # Room and booking request handlers
│   │   ├── emails/       # Booking confirmation template
│   │   ├── middleware/   # Validation, rate limiting, and error handling
│   │   ├── models/       # Mongoose models
│   │   ├── routes/       # REST API routes
│   │   └── services/     # Availability and email services
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── hooks/
    │   ├── lib/
    │   └── pages/
    └── .env.example
```

## Requirements

- Node.js `20.19+` or `22.12+` (required by the current Vite version).
- npm.
- MongoDB running locally or a MongoDB connection string.
- SMTP credentials if booking confirmation emails should be delivered.

## Run locally

### 1. Configure and start the backend

From the project directory:

```powershell
cd backend
npm ci
Copy-Item .env.example .env
```

Edit `backend/.env` and set `MONGODB_URI`. Configure SMTP values if you want to send confirmation emails. The `.env` file is ignored by Git; do not commit credentials.

Start the API:

```powershell
npm run dev
```

By default, the API is available at `http://localhost:5000`.

### 2. Add room data

For a new or intentionally reset development database:

```powershell
npm run seed
```

**Warning:** the seed command deletes all existing room documents before inserting the eight sample rooms. Do not run it against a database whose room records must be preserved.

To update existing room descriptions and view details for Kathmandu without deleting rooms or bookings:

```powershell
npm run migrate:kathmandu
```

### 3. Start the frontend

Open another terminal at the project directory:

```powershell
cd frontend
npm ci
Copy-Item .env.example .env
npm run dev
```

The frontend runs at `http://localhost:5173`. Set `VITE_API_URL` in `frontend/.env` if the API is hosted at a different URL.

## Email configuration

The backend sends a confirmation to the guest email address after a reservation is created. Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, and `SMTP_PASS` in `backend/.env`. `MAIL_FROM` can be left blank to use the authenticated SMTP account as the sender.

For Gmail, use `smtp.gmail.com` on port `587` and a Google app password generated with 2-Step Verification enabled. Keep the app password only in the local `.env` file; never paste it into source code or commit it.

## API overview

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | API health check |
| `GET` | `/api/rooms` | List active rooms |
| `GET` | `/api/rooms/:slug` | Get room details |
| `GET` | `/api/rooms/:id/availability` | Get booked date ranges and availability |
| `POST` | `/api/bookings` | Create a reservation |
| `GET` | `/api/bookings/:reference` | Retrieve a reservation confirmation |

## Production build

From `frontend/`:

```powershell
npm run build
```

To start the backend without the development watcher, run `npm start` from `backend/`.
