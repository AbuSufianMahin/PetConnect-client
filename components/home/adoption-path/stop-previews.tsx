import Image from "next/image";
import { CalendarDays, Check, MapPin, MousePointer2, Search } from "lucide-react";
import { cn } from "@/lib/utils";

/*
  Small pictures of the screen each step happens on. They are pictures, not controls: each sits in a window
  frame named after its page, can't be clicked or focused (inert), and a pointer rests on the control the
  step is about. Hidden from screen readers; the step's own words carry the meaning.
*/

function Window({ page, className, children }: { page: string; className?: string; children: React.ReactNode }) {
  return (
    <div
      aria-hidden
      inert
      className="overflow-hidden rounded-xl border border-border bg-background text-foreground select-none"
    >
      <div className="flex items-center gap-2.5 border-b border-border bg-muted/70 px-3 py-1.5">
        <span className="flex gap-1">
          <span className="size-1.5 rounded-full bg-foreground/20" />
          <span className="size-1.5 rounded-full bg-foreground/20" />
          <span className="size-1.5 rounded-full bg-foreground/20" />
        </span>
        <span className="truncate text-[0.6875rem] text-muted-foreground">{page}</span>
      </div>
      <div className={cn("p-3", className)}>{children}</div>
    </div>
  );
}

// A pointer resting on a control, to show it as something the step's person clicks.
function Pointer({ className }: { className?: string }) {
  return (
    <MousePointer2
      className={cn(
        "absolute size-4.5 fill-foreground stroke-background drop-shadow-[0_1px_1px_rgb(0_0_0/0.25)]",
        className,
      )}
      strokeWidth={1.5}
    />
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1">
      <span className="text-[0.6875rem] font-medium">{label}</span>
      {/* On a phone the boxes are too narrow for the placeholder, so they stay empty there. */}
      <span className="truncate rounded-md border border-input bg-card px-2.5 py-1.5 text-xs text-muted-foreground">
        <span className="max-sm:invisible">{value}</span>
      </span>
    </div>
  );
}

function FindPreview() {
  return (
    <Window page="Pet listing">
      <div className="flex items-center gap-2 rounded-md border border-input bg-card px-2.5 py-1.5 text-xs text-muted-foreground">
        <Search className="size-3.5 shrink-0" />
        Search pet by name
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5 text-[0.6875rem] font-medium">
        {["Cats", "Dogs", "Rabbits", "Fish"].map((k) => (
          <span key={k} className="rounded-full border border-border px-2.5 py-0.5">
            {k}
          </span>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {["/images/how-it-works/cat.webp", "/images/how-it-works/hamster.webp", "/images/how-it-works/parrot.webp"].map(
          (src, i) => (
            <div key={src} className="relative aspect-3/2 rounded-md bg-muted">
              <Image src={src} alt="" fill sizes="10rem" className="rounded-md object-cover" />
              {i === 0 && <Pointer className="right-1 -bottom-2" />}
            </div>
          ),
        )}
      </div>
    </Window>
  );
}

function StoryPreview() {
  return (
    <Window page="Pet details · Milo" className="flex items-center gap-3">
      <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted sm:size-24">
        <Image src="/images/how-it-works/cat.webp" alt="" fill sizes="6rem" className="object-cover" />
      </div>
      <div className="min-w-0">
        <p className="font-heading text-base leading-tight">Milo</p>
        <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[0.6875rem] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="size-3" />2 years
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3" />
            Pickup location
          </span>
        </div>
        <p className="mt-1.5 line-clamp-2 text-xs text-pretty text-muted-foreground">
          Quiet, curious, and always first to the window when it rains.
        </p>
      </div>
    </Window>
  );
}

function RequestPreview() {
  return (
    <Window page="Pet details · Adoption request" className="grid gap-2">
      <div className="grid grid-cols-2 gap-2">
        <Field label="Phone number" value="Enter your phone number" />
        <Field label="Address" value="Enter your address" />
      </div>
      <span className="relative mt-1 justify-self-end rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground">
        Send request
        <Pointer className="-right-1.5 -bottom-3" />
      </span>
    </Window>
  );
}

function DecidePreview() {
  return (
    <Window page="Dashboard · Received adoption requests" className="flex flex-wrap items-center gap-2.5">
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-muted text-[0.6875rem] font-semibold">
        AR
      </span>
      <div className="min-w-36 flex-1 text-xs">
        <p className="truncate font-medium">Request for Milo</p>
        <p className="truncate text-[0.6875rem] text-muted-foreground">Phone and address attached</p>
      </div>
      <span className="ml-auto flex gap-1.5 text-[0.6875rem] font-medium">
        <span className="relative rounded-md bg-primary px-2.5 py-1 text-primary-foreground">
          Accept
          <Pointer className="-right-1.5 -bottom-3" />
        </span>
        <span className="rounded-md border border-border px-2.5 py-1">Reject</span>
      </span>
    </Window>
  );
}

function HomePreview() {
  return (
    <Window page="Pet details · Milo" className="flex items-center gap-3">
      <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-muted">
        <Image src="/images/how-it-works/cat.webp" alt="" fill sizes="3rem" className="object-cover" />
      </div>
      <div className="min-w-0">
        <p className="font-heading text-base leading-tight">Milo</p>
        <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-primary/12 px-2 py-0.5 text-[0.6875rem] font-medium text-primary">
          <Check className="size-3" strokeWidth={2.5} />
          Adopted
        </span>
      </div>
    </Window>
  );
}

export const stopPreviews = [FindPreview, StoryPreview, RequestPreview, DecidePreview, HomePreview];
