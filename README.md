# Bramble — Operations Dashboard

[![React](https://img.shields.io/badge/React-18-20232A?logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![GSAP](https://img.shields.io/badge/Animation-GSAP-88CE02?logo=greensock&logoColor=111111)](https://gsap.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

**Bramble** is a dark, responsive operations dashboard prototype for a small commerce team. It brings daily sales visibility, order fulfillment, inventory monitoring, and order review into one workspace.

## Live Demo

[Open Bramble Operations Dashboard](https://mrchandrayee.github.io/bramble-operations-dashboard/)

## Dashboard modules

### Overview
- Daily and 7-day sales and order summary cards.
- Sales trend chart with period controls and comparison toggle.
- Monthly sales goal progress.
- Latest orders, low-stock snapshot, and sales-source visualization.

### Fulfillment
- Four-stage order Kanban: **To pack**, **Packing**, **Ready to ship**, and **Shipped**.
- Drag orders between columns or use the next-stage action.
- Take-next and ship-all actions for the sample queue.
- Print packing slips using the browser print dialog.

### Inventory
- Stock overview with units on hand, stock value at cost, reorder-level count, and sold-out count.
- Category shelf visualization for product stock levels.
- Filters for all, low-stock, and sold-out products.
- Restock modal with quantity controls.

### Orders
- Search orders by ID, customer, or city.
- Filter the list by fulfillment status.
- Open an order detail drawer to inspect customer, items, totals, carrier, and status.

## Experience and interface

- Responsive dark operations interface with an optional light theme.
- Sidebar navigation for Overview, Fulfillment, Inventory, and Orders.
- Notifications popover, theme control, and toast feedback.
- GSAP entrance transitions and Lucide iconography.
- Included sample commerce data for products and orders.

## Technology

| Layer | Technology |
|---|---|
| UI | React 18 |
| Language | TypeScript 5 |
| Build tool | Vite 6 |
| Animation | GSAP |
| Icons | Lucide React |
| Styling | CSS |


## GitHub Pages deployment

The project is published at [Bramble Operations Dashboard](https://mrchandrayee.github.io/bramble-operations-dashboard/).

- Vite uses `/bramble-operations-dashboard/` as the production base path and `/` during local development.
- The GitHub Actions workflow at `.github/workflows/deploy.yml` installs dependencies, runs the TypeScript/Vite production build, adds an SPA fallback, and deploys the `dist/` directory.
- In **Repository Settings → Pages → Build and deployment**, select **GitHub Actions** as the source.

The source entry `/src/main.tsx` in `index.html` is intentional: Vite rewrites it to a built, hashed asset during production builds. The deployed HTML must reference JavaScript and CSS under `/bramble-operations-dashboard/assets/`, not request `/src/main.tsx` directly.

## Run locally

**Requirements:** Node.js 18 or later and npm.

```bash
git clone https://github.com/mrchandrayee/bramble-operations-dashboard.git
cd bramble-operations-dashboard
npm install
npm run dev
```

Vite prints the local development URL in the terminal (normally `http://localhost:5173`).

## Build and preview

```bash
npm run build
npm run preview
```

The production bundle is generated in `dist/`.

## Project structure

```text
bramble-operations-dashboard/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── README.md
└── src/
    ├── main.tsx
    ├── App.tsx
    └── styles.css
```

## Data and integration scope

This repository is a **front-end demo/prototype**, not a connected commerce back office. Product and order records are sample data defined in the React application. UI interactions update client-side React state and are reset when the page is refreshed.

The current repository does not provide a backend API, database persistence, authentication, role-based access control, live order synchronization, carrier label/tracking services, or payment/refund processing. Those capabilities require separate service and infrastructure integrations before operational production use.

## Reconstructing from the reference recording

The interface was reconstructed from a 23.4-second screen recording. The visible dashboard sections and interactions are recreated in the app; small code text shown in the recording was not legible enough to transcribe verbatim.

## License

See [LICENSE](./LICENSE).
