import { Pointer } from "./pointer";
import { Window } from "./window";

export function DecidePreview() {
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
          <Pointer />
        </span>
        <span className="rounded-md border border-border px-2.5 py-1">Reject</span>
      </span>
    </Window>
  );
}
