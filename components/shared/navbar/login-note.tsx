import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NavigationMenuLink } from "@/components/ui/navigation-menu";

// What a guest sees in place of the member-only links: why an account is needed, and a way to log in.
export function LoginNote({ children }: { children: React.ReactNode }) {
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
