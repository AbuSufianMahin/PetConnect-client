import { Label } from "@/components/ui/label";

// The auth fields: white on the paper ground, a hairline edge, and room to breathe.
export const fieldClass = "h-11 rounded-xl border-border bg-card px-4 shadow-xs md:text-[0.9375rem] dark:bg-card";

// Label, control, then either the error or a standing hint below it.
export function FormField({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  const note = error ?? hint;
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {note && (
        <p id={`${id}-note`} className={error ? "text-sm text-destructive" : "text-sm text-muted-foreground"}>
          {note}
        </p>
      )}
    </div>
  );
}
