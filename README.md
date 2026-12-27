# safarive-platform

**Status: not yet installed, type-checked or built.** No package-lock.json is included. After committing one, switch the workflow to `npm ci`.

## Run locally (Node 22)
    npm install                  # then commit package-lock.json
    cp .env.example .env.local   # leave blank for demo mode
    npm run dev                  # http://localhost:5173/safarive-platform/
    npm run build

## Supabase (the same project as safarive-web)
1. Run `supabase/migrations/*.sql` in the SQL editor, or `supabase db push` (check existing migration history first).
2. Put the project URL and anon/publishable key in `.env.local`. Never use the service_role key.
3. Authentication > URL configuration: add `http://localhost:5173/safarive-platform/` and your deployed URL to Redirect URLs. Keep the Site URL used by safarive-web.

Email confirmation links must be opened in the same browser used to sign up (PKCE).

## Deploy
Push to `main`. In the repo set Settings > Pages > Source to GitHub Actions, and add the three `VITE_*` values under Settings > Secrets and variables > Actions > Variables. Without them the site deploys in demo mode.

## Connecting safarive-web
Point its buttons at `https://<user>.github.io/safarive-platform/#/login` and `#/signup`.
`?next=` accepts an in-app path or a URL on `VITE_MARKETING_URL`.

Accounts are shared, but sessions are stored per origin. If the two sites are on different origins, users log in on each. Serving both from one origin (and the same Supabase project) shares the session. A custom domain at the root needs `base` changed in `vite.config.ts`.

## Structure and scope
`features/` auth and planner, `services/` data access (swap or extend here), `pages/`, `layouts/`.
Not built yet: travel companions, operator profiles and dashboards, password reset, saving group trips, editing published trips. Destinations and guides are sample content in `services/data.ts`. Any signed-in user can publish a trip: add operator verification before launch.
