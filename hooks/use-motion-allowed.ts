"use client";

import { useSyncExternalStore } from "react";

const reducedQuery = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const rq = matchMedia(reducedQuery);
  rq.addEventListener("change", onChange);
  return () => rq.removeEventListener("change", onChange);
}

const getSnapshot = () => !matchMedia(reducedQuery).matches;

/**
 * True on the client when the viewer hasn't asked for reduced motion. On the server it returns
 * `serverDefault` (false unless given): pass true where the moving version is the one to render first,
 * so most visitors don't get one layout from the server and another after hydration.
 */
export function useMotionAllowed(serverDefault = false) {
  return useSyncExternalStore(subscribe, getSnapshot, () => serverDefault);
}
