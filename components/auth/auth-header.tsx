export function AuthHeader({ title, text }: { title: string; text: string }) {
  return (
    <div className="mb-6">
      <h1 className="text-[clamp(1.5rem,8.4vw,2rem)] leading-[1.04] sm:text-[clamp(2rem,3.2vw,2.75rem)] font-normal tracking-[-0.04em]">{title}</h1>
      <p className="mt-2 text-pretty text-muted-foreground">{text}</p>
    </div>
  );
}
