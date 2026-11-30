export function SheetGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <p className="mb-1 text-[0.6875rem] font-semibold tracking-[0.08em] text-muted-foreground uppercase">{title}</p>
      {children}
    </div>
  );
}
