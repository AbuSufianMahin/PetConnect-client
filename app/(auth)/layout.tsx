import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AuthSwitch } from "@/components/auth/auth-switch";
import { Logo } from "@/components/shared/logo";

// One screen, no scrolling: the form column on the left, the photograph framed on the right.
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)]">
      <div className="flex flex-col px-5 pt-3 pb-4 sm:px-10 sm:pt-5 lg:px-[clamp(2.5rem,5vw,5.5rem)]">
        <header className="flex items-center justify-between gap-4">
          <Logo className="max-sm:text-xl" />
          <Link
            href="/"
            className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft aria-hidden className="size-4 max-[22.5rem]:hidden transition-transform duration-300 group-hover:-translate-x-0.5" />
            <span className="link-draw">Back to home</span>
          </Link>
        </header>

        <main id="main" className="mx-auto flex w-full max-w-124 flex-1 flex-col py-4 sm:py-6 lg:pt-[clamp(1rem,calc((100dvh_-_700px)_/_2_+_1rem),6rem)]">
          <AuthSwitch />
          <div className="mt-8">{children}</div>
        </main>
      </div>

      <div className="sticky top-0 hidden h-dvh p-3 lg:block">
        <div className="relative h-full overflow-hidden rounded-[1.75rem] bg-hero">
          {/* Settles in once on load: a slight zoom and fade, CSS only. */}
          <Image
            src="/images/auth/girl-and-puppy.webp"
            alt="A girl crouched on a quiet street, hugging a smiling brown and white puppy"
            fill
            preload
            quality={90}
            sizes="(min-width: 1440px) 740px, 52vw"
            className="object-cover transition-[opacity,scale] duration-1200 ease-[cubic-bezier(0.22,1,0.36,1)] starting:scale-104 starting:opacity-0"
          />
        </div>
      </div>
    </div>
  );
}
