"use client";

import { useMotionAllowed } from "@/hooks/use-motion-allowed";
import { MissionAtRest } from "./mission-at-rest";
import { MissionLive } from "./mission-live";

// Live at every screen size whenever motion is allowed. Under reduced motion the chapters stand
// side by side instead: the same words and pictures, nothing hidden.
export function Mission() {
  // The server renders the live version too, so the page doesn't swap layouts (and fetch every photo
  // a second time) on hydration. Only reduced-motion visitors switch, to the at-rest grid.
  const live = useMotionAllowed(true);

  return live ? <MissionLive /> : <MissionAtRest />;
}
