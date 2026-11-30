"use client";

import { Suspense } from "react";
import { Marked, type Where } from "./marked";

// Marks its children with data-current when the page belongs to this nav word, so a link styles itself
// with in-data-current:. usePathname can suspend on dynamic routes under cacheComponents, so until it
// resolves the children render unmarked.
export function Current({ href, match, children }: Where & { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="contents">{children}</div>}>
      <Marked href={href} match={match}>
        {children}
      </Marked>
    </Suspense>
  );
}
