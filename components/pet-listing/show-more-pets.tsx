"use client";

import { useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, LoaderCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Loads the next twelve by raising ?page= in place: the server renders the longer list, the cards
// already shown stay put, and the button says it is working until the new ones arrive.
export function ShowMorePets({ href }: { href: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  return (
    <Link
      href={href}
      scroll={false}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        if (!pending) startTransition(() => router.replace(href, { scroll: false }));
      }}
      aria-disabled={pending || undefined}
      className={cn(
        buttonVariants({ variant: "outline", size: "lg" }),
        "h-12 w-full rounded-full px-7 text-base sm:w-auto aria-disabled:cursor-progress",
      )}
    >
      {pending ? "Loading more pets" : "Show more pets"}
      {pending ? <LoaderCircle aria-hidden className="animate-spin" /> : <ChevronDown aria-hidden />}
    </Link>
  );
}
