"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { type NavWord, isActive } from "./nav-data";

// Only the plain fields: the icon is a component, which cannot cross from the server to the client.
type Where = Pick<NavWord, "href" | "match">;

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

function Marked({ href, match, children }: Where & { children: React.ReactNode }) {
  const on = isActive({ href, match }, usePathname());
  return (
    <div data-current={on ? "" : undefined} className="contents">
      {children}
    </div>
  );
}
