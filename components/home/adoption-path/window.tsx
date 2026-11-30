import { cn } from "@/lib/utils";

/*
  Small pictures of the screen each step happens on. They are pictures, not controls: each sits in a window
  frame named after its page, can't be clicked or focused (inert), and a pointer rests on the control the
  step is about. Hidden from screen readers; the step's own words carry the meaning.
*/

export function Window({ page, className, children }: { page: string; className?: string; children: React.ReactNode }) {
  return (
    <div
      aria-hidden
      inert
      className="overflow-hidden rounded-xl border border-border bg-background text-foreground select-none"
    >
      <div className="flex items-center gap-2.5 border-b border-border bg-muted/70 px-3 py-1.5">
        <span className="flex gap-1">
          {[0, 1, 2].map((d) => (
            <span key={d} className="size-1.5 rounded-full bg-foreground/20" />
          ))}
        </span>
        <span className="truncate text-[0.6875rem] text-muted-foreground">{page}</span>
      </div>
      <div className={cn("p-3", className)}>{children}</div>
    </div>
  );
}
