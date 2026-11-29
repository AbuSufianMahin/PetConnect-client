import { Cat, Dog, Fish, PawPrint, Rabbit, type LucideIcon } from "lucide-react";

export type NavWord = { name: string; href: string; match: string[]; panel?: boolean };

export const navWords: NavWord[] = [
  { name: "Home", href: "/", match: [] },
  { name: "Pets", href: "/pet-listing", match: ["/pet-listing", "/pet-details"], panel: true },
  { name: "Campaigns", href: "/donation-campaigns", match: ["/donation-campaigns", "/campaign-details"] },
];

export const petKinds: { name: string; href: string; icon: LucideIcon }[] = [
  { name: "Cats", href: "/pet-listing?category=Cat", icon: Cat },
  { name: "Dogs", href: "/pet-listing?category=Dog", icon: Dog },
  { name: "Rabbits", href: "/pet-listing?category=Rabbit", icon: Rabbit },
  { name: "Fish", href: "/pet-listing?category=Fish", icon: Fish },
  { name: "Other pets", href: "/pet-listing?category=Others", icon: PawPrint },
];

export const helpLinks = [
  { name: "Every pet up for adoption", href: "/pet-listing" },
  { name: "Donation campaigns", href: "/donation-campaigns" },
  { name: "List a pet for adoption", href: "/dashboard/add-pet" },
  { name: "Start a donation campaign", href: "/dashboard/create-donation-campaign" },
];

export function isActive(word: NavWord, pathname: string | null) {
  if (word.href === "/") return pathname === "/";
  return word.match.some((m) => pathname?.startsWith(m));
}
