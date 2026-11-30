import { MousePointer2 } from "lucide-react";
import { cn } from "@/lib/utils";

// A pointer resting on a control, to show it as something the step's person clicks. By default it sits
// at the control's bottom-right corner.
export function Pointer({ className }: { className?: string }) {
  return (
    <MousePointer2
      className={cn(
        "absolute -right-1.5 -bottom-3 size-4.5 fill-foreground stroke-background drop-shadow-[0_1px_1px_rgb(0_0_0/0.25)]",
        className,
      )}
      strokeWidth={1.5}
    />
  );
}
