import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, inverse = false }: { className?: string; inverse?: boolean }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-lg font-heading text-2xl font-semibold tracking-[-0.02em]",
        className,
      )}
    >
      {/* The navy paw needs a light tile to read on a dark ground: the dark theme, or an ink bar. */}
      <span className={cn("grid size-10 place-items-center rounded-lg dark:bg-[#f7f9f8]", inverse && "bg-[#f7f9f8]")}>
        <Image
          src="/images/brand/petconnect-logo.png"
          alt=""
          width={36}
          height={36}
          priority
          className="size-8"
        />
      </span>
      PetConnect
    </Link>
  );
}
