import { cn } from "@/lib/utils";

const tones = {
  warm: { bg: "bg-band-warm", fill: "text-band-warm" },
  cool: { bg: "bg-band-cool", fill: "text-band-cool" },
} as const;

// Two gentle crests across the width; filled below the line.
const wave = "M0 28C120 8 240 8 360 28S600 48 720 28S960 8 1080 28S1320 48 1440 28V48H0Z";

const waveClass = "pointer-events-none absolute inset-x-0 block h-5 w-full sm:h-8 lg:h-12";

// A full-width colour ground with wavy top and bottom edges that groups what it holds into one chapter:
// home sections, or the pet listing's filters and list. Both waves lie in the top padding of the section
// below them (the band's first section, then the one after the band), so they never add to the gap
// between sections. `topWave={false}` keeps the top straight: for a band right under the navbar, or one
// that follows another band, whose bottom wave already makes the edge.
export function Band({
  tone,
  topWave = true,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { tone: keyof typeof tones; topWave?: boolean }) {
  const t = tones[tone];
  return (
    <div className={cn("relative", t.bg, className)} {...props}>
      {/* Top edge: the paper cut back over the band's straight top, filled from the top down to the curve. */}
      {topWave && (
        <svg
          aria-hidden
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className={cn(waveClass, "-top-px -scale-y-100 text-background")}
        >
          <path d={wave} fill="currentColor" />
        </svg>
      )}
      {children}
      {/* Bottom edge: the band's colour hanging into the next section, out of phase with the top. */}
      <svg
        aria-hidden
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className={cn(waveClass, "top-full -mt-px rotate-180", t.fill)}
      >
        <path d={wave} fill="currentColor" />
      </svg>
    </div>
  );
}
