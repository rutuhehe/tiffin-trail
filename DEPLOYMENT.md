# Tiffin Trail – Deploying the Frontend

For hosting on **Vercel** or **Render**. This covers the frontend only. The API contract is in
[BACKEND_INTEGRATION.md](BACKEND_INTEGRATION.md). Hosting dashboards change over time, so button and field names
may differ slightly.

## Before you start

1. The backend is deployed and you know its public address, for example `https://your-backend.example.com/api`.
   (The frontend can be deployed earlier, but nothing will load or save until the backend is reachable.)
2. The project is in a GitHub repository. Commit `package.json` and `package-lock.json`.
   `node_modules`, `dist` and `.env` are already listed in `.gitignore`.

## Environment variables (both hosts)

Add these in the hosting dashboard **before** building:

| Name | Value |
| --- | --- |
| `VITE_USE_MOCK` | `false` |
| `VITE_API_BASE_URL` | Your backend address including `/api`, with `https://` |

- If `VITE_USE_MOCK` is missing, the site runs in **mock mode**: data stays in each visitor's browser and the screen
  does not say so.
- If `VITE_API_BASE_URL` is missing, the site tries `http://localhost:5000/api`, which will not work for visitors.
- The values are built into the site. **After changing them, redeploy.**
- They are visible to anyone using the site, so never put passwords or secret keys in a `VITE_` variable.

## Option A: Vercel

1. **Add New → Project**, then import the GitHub repository.
2. Framework preset: **Vite**. Build command `npm run build`, output directory `dist`.
   If the frontend is in a subfolder of the repository, set that folder as the **Root Directory**.
3. Add the two environment variables.
4. **Deploy**.

Page refresh is handled by [vercel.json](vercel.json), which is already in the project.

## Option B: Render

1. **New → Static Site**, then connect the GitHub repository.
2. Build command `npm install && npm run build`, publish directory `dist`.
   If the frontend is in a subfolder, set it as the **Root Directory**.
3. Add the two environment variables.
4. Create the site.
5. In the site's **Redirects/Rewrites** settings, add this rule (`vercel.json` has no effect on Render):

   | Source | Destination | Action |
   | --- | --- | --- |
   | `/*` | `/index.html` | **Rewrite** |

## Backend checklist

- **CORS:** allow the exact address of the deployed frontend, for example `https://your-site.vercel.app`
  (no trailing slash). Keep `http://localhost:5173` for local development. Vercel preview deployments use different
  addresses, so test with the production address unless the backend allows previews too.
- **HTTPS:** the API must use `https://`.
- **SQLite storage:** the database is a file, so it needs a disk that survives restarts and redeploys.
  - Vercel's serverless functions do not keep local file changes, so do not rely on a SQLite file there.
  - On Render, a web service loses local files on restart or redeploy unless a **persistent disk** is attached.
    Check which plans currently offer one.
  - If persistent storage is not available, one option for a demo is for the backend to fill the database at start-up.
    Changes made on the site would still be lost on restart.
- **Slow first request:** some free plans put an idle server to sleep. Open the site a few minutes before a demo.
- **No login:** the proposed API has no authentication. If it is public, anyone who finds it can change or delete data.
  Do not store real personal details.

## After deploying

1. Open the site, then open `/tiffin-orders` directly and refresh. It should load, not show "404".
2. In the browser's developer tools (Network tab), check that requests go to your backend address and succeed.
3. Add a location, then open the site on another device. The location should appear there too.
4. Add an order and a collector, click **Optimise Routes**, and check Route Results and Run History.
