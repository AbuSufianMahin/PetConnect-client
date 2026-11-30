"use client";

import { usePathname } from "next/navigation";
import { type NavWord, isActive } from "../nav-data";

// Only the plain fields: the icon is a component, which cannot cross from the server to the client.
export type Where = Pick<NavWord, "href" | "match">;

export function Marked({ href, match, children }: Where & { children: React.ReactNode }) {
  const on = isActive({ href, match }, usePathname());
  return (
    <div data-current={on ? "" : undefined} className="contents">
      {children}
    </div>
  );
}
