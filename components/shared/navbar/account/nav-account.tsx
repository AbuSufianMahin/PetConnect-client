"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { inkGhost, inkSolid } from "../ink";

// Loaded only when someone is signed in. Until it arrives, an avatar-sized space holds its place.
const AccountMenu = dynamic(() => import("./account-menu").then((m) => m.AccountMenu), {
  ssr: false,
  loading: () => <span aria-hidden className="hidden size-10 rounded-full lg:block" />,
});

// The bar's right end: the account menu when signed in, otherwise Log in and Create account.
export function NavAccount() {
  const { user, logOutUser } = useAuth();

  if (!user) {
    return (
      <>
        <Link
          href="/login"
          className={cn(buttonVariants({ variant: "ghost", size: "lg" }), inkGhost, "hidden lg:inline-flex")}
        >
          Log in
        </Link>
        <Link href="/register" className={cn(buttonVariants({ size: "lg" }), inkSolid, "hidden sm:inline-flex")}>
          Create account
          <ArrowRight aria-hidden className="transition-transform group-hover/button:translate-x-0.5" />
        </Link>
      </>
    );
  }

  return <AccountMenu user={user} onLogOut={() => logOutUser()} />;
}
