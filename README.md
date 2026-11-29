# Tiffin Trail

**Dabbawala Route Optimizer** — *Smarter Routes. Faster Deliveries.*

The frontend for an MCA Data Structures and Algorithms group project. It lets a user build a small
delivery network (homes, railway stations, offices), enter tiffin orders and collectors, request route
optimisation, and compare a naive plan with an optimised one.

> **Scope:** this repository is the **frontend only** (React + Vite). The Express backend, the Supabase database and the
> core DSA work (graph, min-heap, Dijkstra, grouping, nearest-neighbour, 2-opt) are done by other team members.
> Until the backend exists the app runs on built-in **mock services**.

## Run it

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Open the URL Vite prints (normally http://localhost:5173), then start by adding locations in **Map Setup**.

Other scripts: `npm run build` (production build into `dist/`) and `npm run preview`.

## Mock mode and the real API

| Setting | Meaning |
| --- | --- |
| `VITE_USE_MOCK=true` (default) | No backend needed to add and edit data, which is kept in `localStorage`. The app starts empty. |
| `VITE_USE_MOCK=false` | Calls the Express API at `VITE_API_BASE_URL` (default `http://localhost:5000/api`). |

Copy `.env.example` to `.env` to change these, then restart `npm run dev`.
The full request/response contract for the backend team is in **[BACKEND_INTEGRATION.md](BACKEND_INTEGRATION.md)**.

**Important:** the app has no sample data. In mock mode, *Optimise Routes* cannot calculate routes, so Route Results and
Run History stay empty until the real backend is connected.

## Deploying

See **[DEPLOYMENT.md](DEPLOYMENT.md)** for Vercel and Render steps.

## Pages

| Page | What it does |
| --- | --- |
| Dashboard | Overview cards, network overview, last optimisation, "how it works" |
| Map Setup | Add / edit / delete locations and connections, block or unblock a road, interactive SVG network map |
| Tiffin Orders | Add / edit / delete orders with validation, filter by status |
| Collectors | Add / edit / delete collectors with capacity and start location |
| Route Results | Optimise button, summary, naive vs optimised bars, collector route cards, route map, deadline warnings |
| Run History | Earlier runs, view details, open a run in Route Results |

## Project structure

```
src/
  components/
    layout/      Sidebar, Header, PageLayout, Logo
    common/      Button, Modal, ConfirmDialog, FormField, StatusBadge, EmptyState,
                 LoadingState, StatCard, Banner, Icon
    map/         NetworkMap (SVG), RouteMap, MapLegend
    locations/   LocationForm/Table, ConnectionForm/Table
    tiffins/     TiffinForm, TiffinTable
    collectors/  CollectorForm, CollectorTable
    results/     ComparisonCard, CollectorRouteCard, DeadlineWarnings
  pages/         Dashboard, MapSetup, TiffinOrders, Collectors, RouteResults, RunHistory
  services/      api.js (config + fetch helper), one service per area, mockDb.js (mock backend)
  context/       AppDataContext (shared lists), ToastContext (messages)
  hooks/         useFormState, useLocationLookup
  utils/         constants, format helpers, validators
  styles/        variables.css, global.css, illustrations.css
```

How the pieces fit:

- **Pages** call **services**; they never use `fetch` or mock data directly.
- **Services** choose mock or real API with one `USE_MOCK` check per call.
- **`mockDb.js`** is the only place that pretends to be a backend (CRUD + basic validation). It contains no routing algorithm.
- The map is plain SVG drawn by React: no map library or external map service.

## Light and dark mode

Use the sun / moon button in the top bar. Until you pick one, the app follows your system setting; your choice is then
remembered in the browser. Theme colours are tokens in `src/styles/variables.css`, so use a token (not a hex value) for
backgrounds, text and borders in new styles.

## Tech

React 18, Vite, React Router, plain CSS, SVG, Fetch API. No UI framework and no map library.
