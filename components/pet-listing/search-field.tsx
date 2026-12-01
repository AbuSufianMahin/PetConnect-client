import { LoaderCircle, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

// The pet search box: a round field with a spinner while the list updates and a clear button once there is
// text. Used inline above the list and inside the phone filter sheet; the listing controls own its state.
export function SearchField({
  id,
  value,
  pending,
  onChange,
  onClear,
  onSubmit,
  className,
}: {
  id: string;
  value: string;
  pending: boolean;
  onChange: (value: string) => void;
  onClear: () => void;
  onSubmit: () => void;
  className?: string;
}) {
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className={cn("group/search relative", className)}
    >
      <label htmlFor={id} className="sr-only">
        Search pets by name or location
      </label>
      {/* Quiet until used: a faint warm field with a thin navy outline; on focus the outline and the icon
          go navy, with a soft amber ring. */}
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Name or location"
        autoComplete="off"
        enterKeyHint="search"
        className="h-12 w-full rounded-full border border-[color-mix(in_oklab,var(--hero)_15%,transparent)] bg-[color-mix(in_oklab,var(--hero-foreground)_45%,var(--card))] pr-12 pl-11 text-base outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-muted-foreground hover:border-[color-mix(in_oklab,var(--hero)_30%,transparent)] focus-visible:border-[color-mix(in_oklab,var(--hero)_60%,transparent)] focus-visible:ring-3 focus-visible:ring-hero-accent/20 dark:border-[color-mix(in_oklab,var(--hero)_80%,var(--card))] dark:bg-[color-mix(in_oklab,var(--hero)_25%,var(--card))] dark:hover:border-hero dark:focus-visible:border-hero-muted/50 [&::-webkit-search-cancel-button]:appearance-none"
      />
      <Search
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-4 size-4.5 -translate-y-1/2 text-muted-foreground transition-colors duration-200 group-focus-within/search:text-hero dark:group-focus-within/search:text-hero-foreground"
      />
      {pending ? (
        <LoaderCircle
          aria-hidden
          className="absolute top-1/2 right-4 size-4.5 -translate-y-1/2 animate-spin text-muted-foreground"
        />
      ) : (
        value && (
          <button
            type="button"
            onClick={onClear}
            className="absolute top-1/2 right-1 grid size-10 -translate-y-1/2 place-items-center rounded-full text-muted-foreground transition-colors hover:text-foreground active:scale-95"
          >
            <X aria-hidden className="size-4" />
            <span className="sr-only">Clear the search</span>
          </button>
        )
      )}
    </form>
  );
}
