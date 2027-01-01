# ViraStak — 90-Day Brand Authority Programme

This repository now contains the Next.js application for the ViraStak 90-day sales funnel.

## Requirements
- Node.js 20.9 or later
- npm

## Local development
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
npm start
```

## Hostinger deployment
Deploy as a **Node.js / Next.js Web App**. Connect this GitHub repository and configure:
- Build command: `npm run build`
- Start command: `npm start`
- Node.js: 20.9+

The initial migration preserves the existing page markup, styling, WhatsApp enquiry flow and theme toggle. Markup is in `content/landing-page.ts`; styles are in `app/globals.css`. Sections can be progressively extracted into reusable React components and connected to a CMS/admin dashboard.
