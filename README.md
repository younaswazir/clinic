# AI Clinic Management + Smart Diagnosis SaaS

MERN stack hackathon project built from the official PDF requirements. It includes JWT auth, role-based dashboards, patient records, appointments, prescriptions with PDF download, medical history, AI-assisted diagnosis with graceful fallback, analytics, and simulated SaaS plan access.

## Stack

- MongoDB with Mongoose
- Express.js and Node.js
- React.js with Vite
- JWT authentication and role-based access control
- Recharts for analytics
- Node/Express file upload and prescription PDF generation

## Features Covered

- Four roles: admin, doctor, receptionist, patient
- Secure login and protected API routes
- Patient add/edit/profile data and timeline API
- Appointment booking, status tracking, and doctor schedule
- Prescription creation with medicines, dosage, notes, AI explanation, and PDF download
- AI symptom checker with possible conditions, risk level, and suggested tests
- Graceful fallback when no AI key is configured
- Admin and doctor analytics: totals, monthly appointments, simulated revenue, common diagnosis, forecast, prescription count
- SaaS simulation: free and pro plans with feature gating
- Responsive medical dashboard UI with loading and error states

## Local Setup

1. Copy `.env.example` to `.env`.
2. Start MongoDB locally, or set `MONGODB_URI` to your MongoDB connection string.
3. Install dependencies:

```bash
npm install
cd client
npm install
```

4. Seed demo users:

```bash
npm run seed
```

5. Start the backend:

```bash
npm run dev
```

6. In another terminal, start the frontend:

```bash
cd client
npm run dev
```

## Demo Accounts

All accounts use `password123`.

- `admin@clinic.test`
- `doctor@clinic.test`
- `reception@clinic.test`
- `patient@clinic.test`

## AI Configuration

The app works without an AI key by using deterministic fallback responses. To use OpenAI, set `OPENAI_API_KEY` in `.env`. The AI endpoint remains backend-only and never exposes the key to React.
