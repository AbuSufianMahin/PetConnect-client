import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { Current } from "./current";
import { MemberOnly } from "./member-only";
import {
  type NavLinkItem,
  adoptLinks,
  browseCampaigns,
  campaignMemberLinks,
  navWords,
  petKinds,
  rehomeLinks,
} from "./nav-data";

// On the ink bar a link brightens on hover or while its panel is open; the current page's link keeps a tint.
const linkClass =
  "gap-2 text-inverse-foreground/80 hover:bg-inverse-foreground/10 hover:text-inverse-foreground focus:bg-inverse-foreground/10 focus:text-inverse-foreground data-popup-open:bg-inverse-foreground/10 data-popup-open:text-inverse-foreground data-popup-open:hover:bg-inverse-foreground/10 data-open:bg-inverse-foreground/10 data-open:hover:bg-inverse-foreground/10 data-open:focus:bg-inverse-foreground/10 in-data-current:bg-inverse-foreground/15 in-data-current:text-inverse-foreground";

export function DesktopNav() {
  return (
    <NavigationMenu align="center" className="hidden lg:flex">
      <NavigationMenuList className="gap-1">
        {navWords.map((word) => {
          const Icon = word.icon;
          const label = (
            <>
              <Icon aria-hidden className="size-4 shrink-0 text-hero-accent" />
              {word.name}
            </>
          );
          return (
            <NavigationMenuItem key={word.href}>
              <Current href={word.href} match={word.match}>
                {word.panel ? (
                  <NavigationMenuTrigger className={linkClass}>{label}</NavigationMenuTrigger>
                ) : (
                  <NavigationMenuLink
                    render={<Link href={word.href} />}
                    className={cn(navigationMenuTriggerStyle(), linkClass)}
                  >
                    {label}
                  </NavigationMenuLink>
                )}
              </Current>
              {word.panel && (
                <NavigationMenuContent>{word.panel === "pets" ? <PetsPanel /> : <CampaignsPanel />}</NavigationMenuContent>
              )}
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="px-3 pt-2 pb-1.5 text-[0.6875rem] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
        {title}
      </p>
      {children}
    </div>
  );
}

// A link with its icon on the home band colour for its topic; the line under the name is optional.
function Item({ link, tile, described = true }: { link: NavLinkItem; tile: string; described?: boolean }) {
  const Icon = link.icon;
  return (
    <li>
      <NavigationMenuLink
        render={<Link href={link.href} />}
        closeOnClick
        className={cn("gap-3 rounded-xl p-2.5", described ? "items-start" : "py-2")}
      >
        <span className={cn("grid shrink-0 place-items-center rounded-lg text-foreground", tile, described ? "size-9" : "size-8")}>
          <Icon aria-hidden className="size-4" />
        </span>
        <span className="grid gap-0.5">
          <span className="font-medium text-foreground">{link.name}</span>
          {described && <span className="text-xs leading-snug text-muted-foreground">{link.text}</span>}
        </span>
      </NavigationMenuLink>
    </li>
  );
}

function LoginNote({ children }: { children: React.ReactNode }) {
  return (
    <NavigationMenuLink
      render={<Link href="/login" />}
      closeOnClick
      className="group block rounded-xl p-3 text-muted-foreground"
    >
      {children}{" "}
      <span className="inline-flex items-center gap-1 font-medium text-primary">
        Log in
        <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </NavigationMenuLink>
  );
}

function PetsPanel() {
  return (
    <div className="grid w-200 grid-cols-[16rem_1fr_1.3fr] gap-2">
      <NavigationMenuLink
        render={<Link href="/pet-listing" />}
        closeOnClick
        className="group relative block min-h-64 overflow-hidden rounded-xl p-0"
      >
        <Image
          src="/images/girl-and-puppy.webp"
          alt="A child hugging a brown and white puppy on a city street"
          fill
          sizes="16rem"
          className="object-cover object-[55%_75%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-black/75 to-transparent p-4 pt-16 font-heading text-lg leading-tight text-white">
          See every pet waiting for a home
          <ArrowRight aria-hidden className="size-4.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
        </span>
      </NavigationMenuLink>
      <div>
        <Group title="Adopt by kind">
          <ul>
            {petKinds.map(({ name, href, icon: Icon, tint }) => (
              <li key={href}>
                <NavigationMenuLink
                  render={<Link href={href} />}
                  closeOnClick
                  style={{ "--tint": tint } as CSSProperties}
                  className="group gap-3 rounded-xl px-2.5 py-2 font-medium"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[color-mix(in_oklab,var(--tint)_16%,var(--popover))] text-(--tint) transition-colors duration-200 group-hover:bg-(--tint) group-hover:text-white">
                    <Icon aria-hidden className="size-4" />
                  </span>
                  {name}
                </NavigationMenuLink>
              </li>
            ))}
          </ul>
        </Group>
        <MemberOnly>
          <div aria-hidden className="mx-3 my-2 h-px bg-border" />
          <ul>
            {adoptLinks.map((l) => (
              <Item key={l.href} link={l} tile="bg-band-warm" />
            ))}
          </ul>
        </MemberOnly>
      </div>
      <Group title="Rehome a pet">
        <MemberOnly guest={<LoginNote>Listing a pet and answering adoption requests need an account.</LoginNote>}>
          <ul>
            {rehomeLinks.map((l) => (
              <Item key={l.href} link={l} tile="bg-band-warm" />
            ))}
          </ul>
        </MemberOnly>
      </Group>
    </div>
  );
}

// Browsing is open to everyone; giving history and running a campaign need an account.
function CampaignsPanel() {
  return (
    <div className="w-80">
      <ul>
        <Item link={browseCampaigns} tile="bg-band-cool" />
      </ul>
      <div aria-hidden className="mx-3 my-1.5 h-px bg-border" />
      <MemberOnly guest={<LoginNote>Start a campaign or see your donations with an account.</LoginNote>}>
        <ul>
          {campaignMemberLinks.map((l) => (
            <Item key={l.href} link={l} tile="bg-band-cool" described={false} />
          ))}
        </ul>
      </MemberOnly>
    </div>
  );
}
