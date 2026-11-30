import { Bird, PawPrint, type LucideIcon } from "lucide-react";
import { petKinds } from "@/components/shared/navbar/nav-data";

// Ages are stored as decimal years ("0.8", "2.5"); spell them out as years and months:
// "10 months old", "2 years 6 months old".
export function formatAge(raw: string) {
  const total = Math.round(Number(raw) * 12);
  if (!Number.isFinite(total) || total <= 0) return null;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts = [
    years > 0 && `${years} ${years === 1 ? "year" : "years"}`,
    months > 0 && `${months} ${months === 1 ? "month" : "months"}`,
  ].filter(Boolean);
  return `${parts.join(" ")} old`;
}

// The icon and tint each kind wears in the hero's category tiles. Birds get their own icon on the
// "Other" tint; anything else falls back to the paw.
const other = petKinds[petKinds.length - 1];

export function kindOf(category: string): { icon: LucideIcon; tint: string } {
  const kind = petKinds.find((k) => k.href.endsWith(`category=${category}`));
  if (kind) return kind;
  return { icon: category === "Bird" ? Bird : PawPrint, tint: other.tint };
}
