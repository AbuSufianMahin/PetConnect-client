import { cn } from "@/lib/utils";

// The one place that sets the site's content width: up to 1440px, with 20/32/48px side margins.
export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mx-auto w-[min(100%-2.5rem,90rem)] sm:w-[min(100%-4rem,90rem)] lg:w-[min(100%-6rem,90rem)]",
        className,
      )}
      {...props}
    />
  );
}
