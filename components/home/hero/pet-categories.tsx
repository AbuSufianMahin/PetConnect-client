import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { petKinds } from "@/components/shared/navbar/nav-data";
import { cn } from "@/lib/utils";

// Each tile fills with its kind's tint on hover.
// The hover shadow is pre-painted on ::after and only fades, so hover never repaints a blur.

export function PetCategories({ className }: { className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-1 sm:gap-3 md:grid-cols-5 lg:gap-4", className)}>
      {petKinds.map(({ name, href, icon: Icon, tint }) => (
        <li key={href} className="max-md:last:col-span-2">
          <Link
            href={href}
            style={{ "--tint": tint } as CSSProperties}
            className="group relative flex h-full items-center gap-2 rounded-xl border border-border bg-card p-2.5 dark:bg-white/5 shadow-xs transition-[translate,border-color] duration-200 ease-out after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[0_14px_30px_-16px_var(--tint)] after:opacity-0 after:transition-opacity after:duration-200 hover:-translate-y-0.5 hover:border-[color-mix(in_oklab,var(--tint)_40%,transparent)] hover:after:opacity-100 active:translate-y-0 md:flex-col md:px-2 md:py-6 md:text-center lg:px-4 lg:py-7"
          >
            <ArrowUpRight
              aria-hidden
              className="absolute top-3 right-3 size-4 -translate-x-1 translate-y-1 text-(--tint) opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
            />
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[color-mix(in_oklab,var(--tint)_15%,var(--card))] text-(--tint) transition-colors duration-300 group-hover:bg-(--tint) group-hover:text-white md:size-14 md:rounded-xl">
              <Icon aria-hidden className="size-5 transition-transform duration-300 ease-out group-hover:scale-110 md:size-7" />
            </span>
            <span className="font-heading text-base font-semibold tracking-tight whitespace-nowrap lg:text-lg">{name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
