"use client";

import { useSyncExternalStore } from "react";

const reducedQuery = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const rq = matchMedia(reducedQuery);
  rq.addEventListener("change", onChange);
  return () => rq.removeEventListener("change", onChange);
}

const getSnapshot = () => !matchMedia(reducedQuery).matches;

/** True once on the client when the viewer hasn't asked for reduced motion. False on the server. */
export function useMotionAllowed() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
