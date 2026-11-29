"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, LayoutDashboard, LogOut, Menu } from "lucide-react";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { type AuthUser, useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { Container } from "../container";
import { Logo } from "../logo";
import { helpLinks, isActive, navWords, petKinds } from "./nav-data";

const toggleClass = buttonVariants({ variant: "outline", size: "icon-lg" });

function UserAvatar({ user }: { user: AuthUser }) {
  return (
    <Avatar size="lg">
      {user.photoURL && <AvatarImage src={user.photoURL} alt="" referrerPolicy="no-referrer" />}
      <AvatarFallback>{(user.displayName || user.email || "?").charAt(0).toUpperCase()}</AvatarFallback>
    </Avatar>
  );
}

// usePathname can suspend on dynamic routes under cacheComponents,
// so the links render without an active state until it resolves.
function DesktopLinks() {
  return (
    <Suspense fallback={<DesktopLinkList pathname={null} />}>
      <DesktopLinksWithPath />
    </Suspense>
  );
}

function DesktopLinksWithPath() {
  return <DesktopLinkList pathname={usePathname()} />;
}

function DesktopLinkList({ pathname }: { pathname: string | null }) {
  return (
    <NavigationMenu className="hidden lg:flex">
      <NavigationMenuList className="gap-2">
        {navWords.map((word) =>
          word.panel ? (
            <NavigationMenuItem key={word.href}>
              <NavigationMenuTrigger className={cn(isActive(word, pathname) && "bg-muted")}>
                {word.name}
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-176 grid-cols-[1fr_1fr_1.3fr] gap-2">
                  <ul>
                    {petKinds.map(({ name, href, icon: Icon }) => (
                      <li key={href}>
                        <NavigationMenuLink render={<Link href={href} />} closeOnClick>
                          <Icon aria-hidden />
                          {name}
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                  <ul>
                    {helpLinks.map(({ name, href }) => (
                      <li key={href}>
                        <NavigationMenuLink render={<Link href={href} />} closeOnClick>
                          {name}
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                  <NavigationMenuLink
                    render={<Link href="/pet-listing" />}
                    closeOnClick
                    className="group flex-col items-stretch gap-3 overflow-hidden"
                  >
                    <span className="flex items-center justify-between font-medium">
                      Meet the pets waiting for a home
                      <ArrowRight aria-hidden className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <Image
                      src="/images/girl-and-puppy.webp"
                      alt="A child hugging a brown and white puppy on a city street"
                      width={2000}
                      height={2500}
                      sizes="20rem"
                      className="aspect-video rounded-xl object-cover object-[55%_75%]"
                    />
                  </NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
          ) : (
            <NavigationMenuItem key={word.href}>
              <NavigationMenuLink
                render={<Link href={word.href} />}
                active={isActive(word, pathname)}
                className={cn(navigationMenuTriggerStyle(), "data-active:bg-muted")}
              >
                {word.name}
              </NavigationMenuLink>
            </NavigationMenuItem>
          ),
        )}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

export function Navbar() {
  const { user, logOutUser } = useAuth();
  const [sheetOpen, setSheetOpen] = useState(false);
  const closeSheet = () => setSheetOpen(false);

  return (
    <header className="sticky top-0 z-40 h-(--nav-h) border-b border-border bg-background">
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-primary px-4 py-3 font-medium text-primary-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <Container className="flex h-full items-center gap-2 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Logo className="justify-self-start" />
        <DesktopLinks />

        <div className="ml-auto flex items-center gap-2 justify-self-end">
          <AnimatedThemeToggler className={cn(toggleClass, "hidden sm:inline-flex")} />

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger aria-label="Account menu" className="hidden rounded-full lg:block">
                <UserAvatar user={user} />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-60">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>
                    <span className="block truncate font-medium text-foreground">{user.displayName}</span>
                    <span className="block truncate">{user.email}</span>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem render={<Link href="/dashboard" />}>
                  <LayoutDashboard aria-hidden />
                  Dashboard
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => logOutUser()}>
                  <LogOut aria-hidden />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link href="/login" className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "hidden lg:inline-flex")}>
                Log in
              </Link>
              <Link href="/register" className={cn(buttonVariants({ size: "lg" }), "hidden sm:inline-flex")}>
                Create account
                <ArrowRight aria-hidden className="transition-transform group-hover/button:translate-x-0.5" />
              </Link>
            </>
          )}

          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger
              render={<Button variant="outline" size="icon-lg" className="lg:hidden" aria-label="Open menu" />}
            >
              <Menu aria-hidden />
            </SheetTrigger>
            <SheetContent className="data-[side=right]:w-full data-[side=right]:sm:max-w-sm">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>

              <nav aria-label="Main" className="px-6">
                {navWords.map((word) => (
                  <Link
                    key={word.href}
                    href={word.href}
                    onClick={closeSheet}
                    className="flex h-14 items-center border-b border-border text-xl font-medium"
                  >
                    {word.name}
                  </Link>
                ))}
                <p className="mt-6 mb-1 text-muted-foreground">Browse by kind</p>
                <div className="grid grid-cols-2 gap-x-4">
                  {petKinds.map(({ name, href, icon: Icon }) => (
                    <Link key={href} href={href} onClick={closeSheet} className="flex h-11 items-center gap-3 font-medium">
                      <Icon className="size-4" aria-hidden />
                      {name}
                    </Link>
                  ))}
                </div>
              </nav>

              <div className="mt-auto space-y-3 p-6">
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
                    <Link href="/dashboard" onClick={closeSheet} className={cn(buttonVariants({ size: "lg" }), "w-full")}>
                      <LayoutDashboard aria-hidden />
                      Open dashboard
                    </Link>
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full"
                      onClick={() => {
                        closeSheet();
                        logOutUser();
                      }}
                    >
                      <LogOut aria-hidden />
                      Log out
                    </Button>
                  </>
                ) : (
                  <>
                    <Link href="/login" onClick={closeSheet} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full")}>
                      Log in
                    </Link>
                    <Link href="/register" onClick={closeSheet} className={cn(buttonVariants({ size: "lg" }), "w-full sm:hidden")}>
                      Create account
                      <ArrowRight aria-hidden />
                    </Link>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}
