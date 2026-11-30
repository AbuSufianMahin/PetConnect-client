import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NavigationMenuLink } from "@/components/ui/navigation-menu";
import { LoginNote } from "./login-note";
import { MemberOnly } from "./member-only";
import { adoptLinks, petKinds, rehomeLinks } from "../nav-data";
import { PanelLink } from "./panel-link";

const groupTitleClass = "px-3 pt-2 pb-1.5 text-[0.6875rem] font-semibold tracking-[0.08em] text-muted-foreground uppercase";

export function PetsPanel() {
  return (
    <div className="grid w-200 grid-cols-[16rem_1fr_1.3fr] gap-2">
      <NavigationMenuLink
        render={<Link href="/pet-listing" />}
        closeOnClick
        className="group relative block min-h-64 overflow-hidden rounded-xl p-0"
      >
        <Image
          src="/images/auth/girl-and-puppy.webp"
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
        <p className={groupTitleClass}>Adopt by kind</p>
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
        <MemberOnly>
          <div aria-hidden className="mx-3 my-2 h-px bg-border" />
          <ul>
            {adoptLinks.map((l) => (
              <PanelLink key={l.href} link={l} tile="bg-band-warm" />
            ))}
          </ul>
        </MemberOnly>
      </div>
      <div>
        <p className={groupTitleClass}>Rehome a pet</p>
        <MemberOnly guest={<LoginNote>Listing a pet and answering adoption requests need an account.</LoginNote>}>
          <ul>
            {rehomeLinks.map((l) => (
              <PanelLink key={l.href} link={l} tile="bg-band-warm" />
            ))}
          </ul>
        </MemberOnly>
      </div>
    </div>
  );
}
