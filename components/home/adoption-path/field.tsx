export function Field({ label, value }: { label: string; value: string }) {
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
