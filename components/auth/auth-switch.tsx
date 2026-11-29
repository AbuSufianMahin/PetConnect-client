"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/login", label: "Log in" },
  { href: "/register", label: "Create account" },
];

// The layout stays mounted between the two pages, so the pill slides across instead of jumping.
export function AuthSwitch() {
  return (
    <Suspense fallback={<SwitchList pathname={null} />}>
      <SwitchWithPath />
    </Suspense>
  );
}

function SwitchWithPath() {
  return <SwitchList pathname={usePathname()} />;
}

function SwitchList({ pathname }: { pathname: string | null }) {
  const current = tabs.findIndex((t) => t.href === pathname);
  return (
    <nav aria-label="Log in or create an account" className="relative grid grid-cols-2 rounded-full bg-muted p-1">
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-card shadow-sm ring-1 ring-border transition-[translate,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          current === 1 && "translate-x-full",
          current === -1 && "opacity-0",
        )}
      />
      {tabs.map((t, i) => (
        <Link
          key={t.href}
          href={t.href}
          aria-current={i === current ? "page" : undefined}
          className="relative grid h-11 place-items-center rounded-full text-sm font-medium text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
        >
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
