# Ayushi

Early access landing page for a personal finance app. Next.js, Tailwind CSS and shadcn-style components.

## Run locally

    npm install
    npm run dev

## Collect signups

Set `WAITLIST_WEBHOOK_URL` (see `.env.example`) to an endpoint that accepts a JSON POST,
such as a Google Apps Script web app or a form service. Without it, signups are only
logged in development and are rejected in production.

## Rename the app

Edit `src/lib/site.ts`.
