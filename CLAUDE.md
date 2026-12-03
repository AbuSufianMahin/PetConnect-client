@docs/migration-note.md

## Code rules
- One React component per `.tsx` file. Plain helper functions and constants can share the file.
- Don't break a component into smaller components unless it's needed: keep markup inline until the component grows past about 150-200 lines, or a piece is reused. Not every 50 lines.
- Use as few components as the code allows. Add a wrapper or inner component only when it's required, for example a `Suspense` boundary around a hook that suspends. Check first that the hook really suspends there. Don't add one just to pass a prop or call a hook.
- An extracted component goes in its own sibling file in the same folder, named after the component (for example `RecentPetsList`, used by `recently-added-pets.tsx`, lives in `recent-pets-list.tsx` next to it). The same applies under `app/` and `components/`.
- Buttons use shadcn's `Button` from `components/ui/button.tsx`. Don't build custom buttons or restyle a `<button>` by hand. Keep them minimal, like the login button in `components/auth/login/login-form.tsx`: size and radius tweaks only, no extra shadows, gradients or hover lifts.

## Data fetching
- Every request goes through axios (`axiosPublic` in `lib/api.ts`). TanStack Query wraps axios calls; it never replaces them.
- Public pages (home, pet listing, pet details, campaigns): fetch on the server in a server component with axios and `"use cache"`. No `useQuery` there, so the page arrives rendered with no loading skeleton.
- Dashboard and other logged-in pages: client components. Reads use `useQuery` with axios; writes (POST, PUT, PATCH, DELETE) use `useMutation` with axios, then invalidate the queries they change. These need the user's token, which only exists in the browser.
