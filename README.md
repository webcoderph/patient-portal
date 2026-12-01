# Carewell Patient Portal — Next.js starter

A responsive patient-portal **UI prototype** built with Next.js App Router, React, TypeScript, Tailwind CSS v4, and Lucide icons.

## Included
- Responsive patient dashboard
- Upcoming appointment cards
- Care-team panel
- Medical-record list
- Appointment request modal
- Mobile navigation
- Demo interaction states
- Supabase environment-variable template

## Requirements
- Node.js 20.9 or later
- npm

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

The dashboard currently uses static demo data. The Supabase environment variables are placeholders; no database calls or authentication are wired up yet.

## Suggested next implementation steps

1. Create a Supabase project and configure `.env.local`.
2. Implement Supabase SSR clients for browser and server.
3. Add authentication and protected server-side routes.
4. Create `profiles`, `patients`, `appointments`, `medical_records`, and `audit_logs` tables.
5. Add and test Row Level Security policies for every patient-owned table.
6. Replace mock data with server-side database queries.
7. Add secure document storage, audit events, monitoring, backups, and automated tests.

## Important security notice

This is a **UI starter/demo**, not a production-ready healthcare application. Do not enter real patient information. Before production use, implement and independently review authentication, authorization, database RLS, secure file handling, audit logging, encryption, backup/recovery, privacy controls, and applicable healthcare/privacy compliance. Never expose a Supabase service-role key in browser code.
