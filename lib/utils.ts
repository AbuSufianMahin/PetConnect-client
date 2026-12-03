export { cn } from "cn"

// Where to go after signing in: the ?redirect= path, read at call time so pages need no
// useSearchParams (and no Suspense). Only same-site paths count: "//evil.com" would leave the site.
export function getRedirectPath() {
  const next = new URLSearchParams(window.location.search).get("redirect")
  return next?.startsWith("/") && !next.startsWith("//") ? next : "/"
}
