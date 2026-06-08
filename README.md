# Axiom Portfolio

A motion-heavy portfolio for Dhaval Kothari, built with Next.js App Router, TypeScript, Tailwind CSS, GSAP, Framer Motion, and React Three Fiber.

## Local Development

Install dependencies and start the development server:

```sh
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` starts the local Next.js server.
- `npm run lint` runs the Next.js ESLint checks.
- `npm run build` creates a production build.
- `npm run start` serves the production build.

## Environment

The contact endpoint can send email through Resend when these variables are available:

```sh
RESEND_API_KEY=
CONTACT_EMAIL=
CONTACT_FROM_EMAIL=
```

`CONTACT_FROM_EMAIL` is optional and defaults to Resend's onboarding sender. Without a Resend key, the contact UI still renders and reports a delivery setup message after submission.

## Project Structure

- `src/app` contains App Router pages, metadata, and API routes.
- `src/components/sections` contains the homepage sections.
- `src/components/canvas` contains the R3F visual layers.
- `src/lib/projects.ts` owns portfolio content and project metadata.
- `public/projects` stores project preview artwork.

## Deployment

The app is configured for Vercel with security headers in `next.config.mjs` and `vercel.json`.
