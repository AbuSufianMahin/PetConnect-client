import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Container } from "./container";

const columns = [
  {
    title: "Explore",
    links: [
      { name: "Home", href: "/" },
      { name: "Pets for adoption", href: "/pet-listing" },
      { name: "Donation campaigns", href: "/donation-campaigns" },
    ],
  },
  {
    title: "Account",
    links: [
      { name: "Log in", href: "/login" },
      { name: "Create account", href: "/register" },
      { name: "Dashboard", href: "/dashboard" },
      { name: "List a pet", href: "/dashboard/add-pet" },
    ],
  },
];

// Under cacheComponents a bare `new Date()` breaks prerendering; a cached value is fine for a year.
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();

  return (
    <footer className="bg-inverse text-inverse-foreground">
      <Container>
        <div className="grid gap-6 py-16 md:py-24 lg:grid-cols-12 lg:items-end">
          <h2 className="text-4xl leading-[1.05] font-normal tracking-[-0.03em] text-balance sm:text-5xl lg:col-span-6 lg:text-6xl">
            A pet near you is waiting for a home.
          </h2>
          <div className="lg:col-span-6">
            <p className="max-w-xl text-lg text-inverse-muted">
              Browse the pets listed for adoption, or fund the care of one still recovering.
            </p>
            <Link
              href="/pet-listing"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-6 h-14 w-full justify-between px-6 text-lg",
                "bg-inverse-foreground text-inverse hover:bg-inverse-foreground/90 focus-visible:outline-inverse-foreground",
              )}
            >
              Find a pet to adopt
              <ArrowRight aria-hidden className="transition-transform group-hover/button:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-12 border-t border-inverse-foreground/15 py-14 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-6">
            <Link href="/" className="group inline-flex max-w-full items-center gap-3 rounded-lg sm:gap-4">
              <Image
                src="/images/brand/petconnect-logo.png"
                alt=""
                width={64}
                height={64}
                className="size-12 shrink-0 rounded-xl bg-[#f7f9f8] p-1.5 transition-transform duration-200 group-hover:-translate-y-0.5 sm:size-16 sm:p-2"
              />
              <span className="font-heading text-4xl font-medium tracking-[-0.035em] sm:text-6xl lg:text-7xl">PetConnect</span>
            </Link>
            <p className="mt-4 text-inverse-muted">Connecting paws with hearts.</p>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="lg:col-span-3">
              <h3 className="mb-2 text-sm text-inverse-muted">{col.title}</h3>
              <ul>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex min-h-11 items-center text-[15px] font-medium focus-visible:outline-inverse-foreground"
                    >
                      <span className="link-draw">{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-inverse-foreground/15 py-6 text-sm text-inverse-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} PetConnect</p>
          <p>Adopt. Donate. Make a change.</p>
        </div>
      </Container>
    </footer>
  );
}
