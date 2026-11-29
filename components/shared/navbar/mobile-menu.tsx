"use client";

import { type CSSProperties, useState } from "react";
import Link from "next/link";
import { ArrowRight, LayoutDashboard, LogOut, Menu } from "lucide-react";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { inkOutline } from "./ink";
import { UserAvatar } from "./nav-account";
import {
  type NavLinkItem,
  adoptLinks,
  browseCampaigns,
  campaignMemberLinks,
  navWords,
  petKinds,
  rehomeLinks,
} from "./nav-data";

function SheetGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <p className="mb-1 text-[0.6875rem] font-semibold tracking-[0.08em] text-muted-foreground uppercase">{title}</p>
      {children}
    </div>
  );
}

function SheetLinks({ links, tile, onNavigate }: { links: NavLinkItem[]; tile: string; onNavigate: () => void }) {
  return (
    <ul>
      {links.map(({ name, href, icon: Icon }) => (
        <li key={href}>
          <Link href={href} onClick={onNavigate} className="flex h-12 items-center gap-3 font-medium">
            <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg", tile)}>
              <Icon aria-hidden className="size-4" />
            </span>
            {name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// Phones and tablets: the same groups as the desktop panels, with the account links only once signed in.
export function MobileMenu({ toggleClass }: { toggleClass: string }) {
  const { user, logOutUser } = useAuth();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button variant="outline" size="icon-lg" className={cn(inkOutline, "lg:hidden")} aria-label="Open menu" />}>
        <Menu aria-hidden />
      </SheetTrigger>
      <SheetContent className="data-[side=right]:w-full data-[side=right]:sm:max-w-sm">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>

        <nav aria-label="Main" className="min-h-0 flex-1 overflow-y-auto px-6 pb-4">
          {navWords.map(({ name, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              className="flex h-14 items-center gap-3 border-b border-border text-xl font-medium"
            >
              <Icon aria-hidden className="size-5 text-primary" />
              {name}
            </Link>
          ))}

          <SheetGroup title="Adopt by kind">
            <ul className="grid grid-cols-2 gap-x-4">
              {petKinds.map(({ name, href, icon: Icon, tint }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={close}
                    style={{ "--tint": tint } as CSSProperties}
                    className="flex h-12 items-center gap-3 font-medium"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[color-mix(in_oklab,var(--tint)_16%,var(--popover))] text-(--tint)">
                      <Icon aria-hidden className="size-4" />
                    </span>
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
            {user && <SheetLinks links={adoptLinks} tile="bg-band-warm" onNavigate={close} />}
          </SheetGroup>

          {user && (
            <SheetGroup title="Rehome a pet">
              <SheetLinks links={rehomeLinks} tile="bg-band-warm" onNavigate={close} />
            </SheetGroup>
          )}

          <SheetGroup title="Campaigns">
            <SheetLinks
              links={user ? [browseCampaigns, ...campaignMemberLinks] : [browseCampaigns]}
              tile="bg-band-cool"
              onNavigate={close}
            />
          </SheetGroup>
        </nav>

        <div className="space-y-3 border-t border-border p-6">
          <div className="flex items-center justify-between sm:hidden">
            <span className="font-medium">Theme</span>
            <AnimatedThemeToggler className={toggleClass} />
          </div>
          {user ? (
            <>
              <div className="flex items-center gap-3">
                <UserAvatar user={user} />
                <div className="min-w-0">
                  <p className="truncate font-semibold">{user.displayName}</p>
                  <p className="truncate text-muted-foreground">{user.email}</p>
                </div>
              </div>
              <Link href="/dashboard" onClick={close} className={cn(buttonVariants({ size: "lg" }), "w-full")}>
                <LayoutDashboard aria-hidden />
                Open dashboard
              </Link>
              <Button
                variant="outline"
                size="lg"
                className="w-full"
                onClick={() => {
                  close();
                  logOutUser();
                }}
              >
                <LogOut aria-hidden />
                Log out
              </Button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                onClick={close}
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full")}
              >
                Log in
              </Link>
              <Link href="/register" onClick={close} className={cn(buttonVariants({ size: "lg" }), "w-full sm:hidden")}>
                Create account
                <ArrowRight aria-hidden />
              </Link>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
