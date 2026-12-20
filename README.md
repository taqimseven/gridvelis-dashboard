# Gridvelis Dashboard

**Enterprise admin dashboard template** · Next.js, TypeScript and Tailwind CSS.

Gridvelis is an independently branded, reusable, responsive administration interface with a navy workspace navigation, accessible interactive components, analytical charts and realistic fictional business records. It provides a working frontend foundation for internal operations, SaaS products and portfolio projects.

[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> This is a frontend demonstration. Transactions, names, emails, analytics, and user roles are fictional. There is no production backend, authentication, authorization, email delivery, or payment processing.

## Screenshots

The screenshots below are captured from the running application in a real headless Chromium browser using Playwright. No design mockups.

### Overview

![Enterprise dashboard overview](docs/screenshots/01-overview.png)

### Analytics

![Revenue and transaction analytics](docs/screenshots/02-analytics.png)

### User management

![User directory with search, filters and pagination](docs/screenshots/03-users.png)

### Transactions

![Transaction records and payment filters](docs/screenshots/04-transactions.png)

### Settings

![Profile and workspace settings](docs/screenshots/05-settings.png)

<details>
<summary>Dark mode, command palette and mobile layout</summary>

![Dark mode overview](docs/screenshots/06-dark-mode.png)

![Command palette](docs/screenshots/07-command-palette.png)

![Mobile dashboard](docs/screenshots/08-mobile.png)

</details>

## Features

| Module | Functionality |
|---|---|
| Overview | Revenue, transaction count, active users, completion rate, payment distribution and recent records |
| Analytics | 7/30/90-day periods, current vs previous revenue, average order value, status breakdown and CSV |
| User management | Search, role/status filters, pagination, sorting, create/edit/delete users and CSV export |
| Transactions | Search by ID or customer, status/method filters, pagination, amount sorting, detail dialog and CSV |
| Settings | Profile, workspace name, timezone preference, notification preferences, light/dark appearance and reset |
| App shell | Responsive sidebar, mobile navigation, notification demo, keyboard-accessible command palette (Ctrl/Cmd+K) |
| Persistence | Local browser storage for users, profile and theme; no API key needed |

## Quick start

Requires Node.js 22 or newer and npm. Node 24 was used for this project's local verification.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. No environment configuration, API key or database is required.

Production build:

```bash
npm run build
npm start
```

## Stack and architecture

- **Next.js App Router** provides separate, directly linkable routes.
- **TypeScript** types mock entities and reusable UI props.
- **Tailwind CSS** and CSS custom properties implement the light/dark enterprise design system.
- **shadcn/ui-style local components** use the shadcn New York component architecture, Radix Dialog and Slot, class-variance-authority, clsx and tailwind-merge. Button, Card, Input and Modal are customized source components owned by this repository, not an imported complete component library.
- **Recharts** renders interactive area, bar and donut charts.
- **Lucide React** provides icons.
- **Framer Motion** animates page transitions and mobile overlay.
- **Playwright** verifies real browser flows and captures screenshots; Node test runner plus tsx verifies domain logic.

```text
gridvelis-dashboard/
├── app/
│   ├── page.tsx                 # Overview
│   ├── analytics/page.tsx
│   ├── users/page.tsx
│   ├── transactions/page.tsx
│   ├── settings/page.tsx
│   ├── icon.tsx            # Gridvelis favicon
│   ├── globals.css              # Design tokens & responsive layout
│   └── layout.tsx
├── components/
│   ├── ui/                     # Reusable primitives
│   ├── common.tsx               # Metrics, filtering, pagination
│   ├── overview.tsx             # Shared dashboard & analytics
│   ├── provider.tsx             # Theme and mock persistence
│   └── shell.tsx                # Navigation, palette, top bar
├── lib/
│   ├── data.ts                  # Deterministic demo data & calculations
│   └── utils.ts                 # CSV, formatting and pagination
├── tests/
│   ├── data.test.ts
│   └── dashboard.spec.ts
├── docs/screenshots/
├── .github/workflows/ci.yml
├── components.json
├── package.json
├── package-lock.json
├── playwright.config.ts
├── LICENSE
└── README.md
```

## Customizing the template

- Modify token values in `app/globals.css` for brand colors, surface colors, typography and dark mode.
- Add routes under `app/` and include their menu links in `components/shell.tsx`.
- Use the shared `Heading`, `Metric`, `Status`, `SearchField` and `Pager` from `components/common.tsx`.
- Customize the shadcn-style primitives under `components/ui/`. The components config enables a future shadcn CLI workflow; additional generated components may need token adjustments.
- Replace the demo data in `lib/data.ts` with an adapter calling your API. Keep filtering/aggregation on the server for large production datasets.
- Connect a real identity provider and enforce role permissions on the server before using the template with live business data.

## Demo data and calculations

The deterministic seed includes 24 fictional users and 180 days of transactions ending November 30, 2025. Reporting windows use that fixed end date to ensure reproducibility. Revenue includes only completed transactions; refunds, failed and pending payments are excluded. The completion rate is completed count divided by transaction count. The previous-period comparison uses the immediately preceding window of equal length. The percentage change in the completion rate is a relative change, not a percentage-point difference.

User CRUD, profile, theme and preferences are saved in browser localStorage. Transactions are read-only. The timezone and notifications preferences are illustrative; they do not alter the fixed UTC demo dates or send real messages. Notification read state is session-only. Export includes the complete filtered result, not just the currently visible page; CSV strings are escaped and spreadsheet formula prefixes neutralized.

## Testing and screenshot evidence

```bash
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

On Linux CI, use `npx playwright install --with-deps chromium` to install browser system dependencies. The E2E suite starts the production server, exercises the key workflows and overwrites screenshots in `docs/screenshots/`. To use an existing Chromium executable, set the `CHROMIUM_EXECUTABLE` environment variable before running the suite.

**Local verification:** Node.js 24.24.0, Next.js 15.5.31; TypeScript check and production build passed, 8 of 8 unit tests passed, and 4 of 4 Chromium end-to-end scenarios passed.

The unit suite checks uniqueness, period filtering, reconciliation of revenue charts and KPIs, completed-payment accounting, filters, pagination and CSV safety. The browser suite verifies the Gridvelis page title, four-tile brand mark and favicon, and exercises navigation, filtering, export, user CRUD, settings persistence, theme, keyboard navigation and mobile layout. GitHub Actions runs these checks on push and pull request.

## Deploy to Vercel

1. Create a new GitHub repository and push the extracted project (including dotfiles and lockfile).
2. In Vercel, import the GitHub repository.
3. Choose the Next.js framework preset and project root containing `package.json`.
4. Use the default npm install and Next.js build settings. There are no environment variables.
5. Deploy. Changes pushed to the connected branch can trigger redeployment according to your project settings.

The template is not pre-deployed; a Vercel account and access to the repository are needed. Check account plan and usage limits before deploying.

## Publish on GitHub

Create an empty repository named `gridvelis-dashboard`. Extract the ZIP and run the following in the inner project directory (where package.json lives):

```bash
git init
git add .
git commit -m "Initial release: Gridvelis enterprise dashboard"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/gridvelis-dashboard.git
git push -u origin main
```

Keep `docs/screenshots/` with its relative paths so GitHub renders the README images. Do not commit node_modules, build output or credentials.

Suggested description: **Modern enterprise admin dashboard template with Next.js, TypeScript, Tailwind, Recharts and responsive dark mode.**

Suggested topics: `nextjs`, `typescript`, `tailwindcss`, `dashboard`, `admin-template`, `recharts`, `shadcn-ui`, `open-source`.

## Limitations

Gridvelis is a frontend starter, not a secure production admin console. User records and preferences live in one browser; there is no server-side authorization, database, authentication, or live payment connection. The included data is simulated, not business evidence. Browser tests cover Chromium at the specified desktop and mobile dimensions; they do not certify every browser or assistive technology.

## License

MIT. See [LICENSE](LICENSE). You are welcome to modify the source and use it for personal or commercial projects in accordance with the license. Contributions and issue reports are welcome.
