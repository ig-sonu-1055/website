# Movie Booking Application

A full-stack MERN project for booking movie tickets and admin management.

## Tech Stack
- MongoDB
- Express.js
- React (Vite, Tailwind CSS)
- Node.js

## How to Run
1. Install dependencies:
   - `npm install` (root)
   - `npm install` (in `/server` and `/client`)
2. Set up environment variables:
   - Copy `/server/.env.example` to `/server/.env` and fill in values.
3. Start development:
   - `npm run dev` (from root, runs server and client concurrently)

## Default Admin User
If you want a seeded admin user, create a seed script in `/server/src/utils/seedAdmin.js` and run it once.

## Features
- User registration, login, JWT auth
- Movie, theatre, show, booking CRUD (admin)
- Responsive UI, protected routes
- Booking with seat selection
- Admin dashboard and management

---

For any missing features, add follow-up prompts in Copilot Chat.
