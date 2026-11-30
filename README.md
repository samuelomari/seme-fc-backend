# Seme FC Backend (seme-fc-backend)

The official REST API, database schema, authentication, and business logic engine for **Seme FC** football club and online merchandise store.

## Tech Stack
- **Node.js** (v20+)
- **Express.js** (REST API)
- **Prisma ORM & PostgreSQL** (Schema defined in `prisma/schema.prisma`)
- **JWT & bcryptjs** (Secure authentication & role authorization)
- **M-Pesa STK Push / Pesapal Integration Engine** (E-commerce order callbacks)

## API Endpoints Overview

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| POST | `/api/auth/login` | Admin & Supporter Login | Public |
| POST | `/api/auth/register` | User / Supporter Registration | Public |
| GET | `/api/players` | List squad players & stats | Public |
| POST | `/api/players` | Create new player profile | Admin |
| GET | `/api/fixtures` | Get fixtures, results & match reports | Public |
| POST | `/api/fixtures` | Schedule new match | Admin |
| GET | `/api/standings` | Get current league table | Public |
| GET | `/api/news` | List club announcements & articles | Public |
| GET | `/api/gallery` | Photographs & match day moments | Public |
| GET | `/api/products` | E-commerce merchandise store items | Public |
| POST | `/api/orders` | Place merchandise order | Public |
| POST | `/api/payments/mpesa/stkpush` | Trigger M-Pesa STK push prompt | Public |
| POST | `/api/payments/mpesa/confirm` | Confirm payment callback | Public |
| POST | `/api/supporters` | Register official club membership | Public |
| POST | `/api/contact` | Submit general/sponsorship inquiry | Public |
| POST | `/api/votes` | Cast Man of the Match / POM vote | Public |
| GET | `/api/admin/stats` | Admin dashboard overview metrics | Admin |

## Default Admin Credentials
- **Email:** `admin@semefc.co.ke`
- **Password:** `Admin@2026`

## Getting Started
```bash
npm install
npm run dev
```
Server runs on `http://localhost:5000` by default.
