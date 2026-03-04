# CertSense AI Dashboard

Next.js 14 (App Router) + TypeScript dashboard with dark mode, Tailwind CSS, Framer Motion, and Lucide icons.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000); the app redirects to `/dashboard`.

## Routes

| Route | Description |
|-------|-------------|
| `/dashboard` | Main dashboard: metrics, live error stream, AI chat panel |
| `/certificates` | Certificate list (links to detail) |
| `/certificate/[id]` | Certificate detail + chain diagram |
| `/analytics` | Reports / analytics placeholder |
| `/domains` | Domains placeholder |
| `/integrations` | Integrations placeholder |

## Tech Stack

- **Next.js 14** (App Router), **TypeScript**
- **Tailwind CSS** (dark mode via `class` on `<html>`)
- **Lucide React** icons
- **Framer Motion** for animations
- **Responsive layout**: sidebar collapses to top nav on small screens

## Components

- `MetricCard` – KPI card with icon, value, optional trend
- `ErrorStreamCard` – Filterable/sortable error list with search
- `AIChatPanel` – Chat UI with suggested actions and questions
- `CertificateChainDiagram` – Vertical chain (root → intermediate → leaf)

All under `src/components/dashboard/` and re-exported from `src/components/dashboard/index.ts`.
