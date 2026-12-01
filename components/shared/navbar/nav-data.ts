import {
  Bird,
  Cat,
  ClipboardList,
  Dog,
  Fish,
  HandCoins,
  HandHeart,
  House,
  Inbox,
  Megaphone,
  PawPrint,
  Rabbit,
  ReceiptText,
  Send,
  SquarePlus,
  type LucideIcon,
} from "lucide-react";

export type NavWord = {
  name: string;
  href: string;
  icon: LucideIcon;
  match: string[];
  panel?: "pets" | "campaigns";
};

export const navWords: NavWord[] = [
  { name: "Home", href: "/", icon: House, match: [] },
  { name: "Pets", href: "/pet-listing", icon: PawPrint, match: ["/pet-listing", "/pet-details"], panel: "pets" },
  {
    name: "Campaigns",
    href: "/donation-campaigns",
    icon: HandHeart,
    match: ["/donation-campaigns", "/campaign-details"],
    panel: "campaigns",
  },
];

// One warm or cool tint per kind, shared by the hero tiles and the menus.
export const petKinds: { name: string; href: string; icon: LucideIcon; tint: string }[] = [
  { name: "Cats", href: "/pet-listing?category=Cat", icon: Cat, tint: "#e8893a" },
  { name: "Dogs", href: "/pet-listing?category=Dog", icon: Dog, tint: "#e0674f" },
  { name: "Rabbits", href: "/pet-listing?category=Rabbit", icon: Rabbit, tint: "#5f9a54" },
  { name: "Fish", href: "/pet-listing?category=Fish", icon: Fish, tint: "#3a8cc4" },
  { name: "Birds", href: "/pet-listing?category=Bird", icon: Bird, tint: "#8a6cc4" },
  { name: "Other pets", href: "/pet-listing?category=Other", icon: PawPrint, tint: "#a07f52" },
];

export type NavLinkItem = { name: string; text: string; href: string; icon: LucideIcon };

// Pets: the adopter's side, then the side of someone finding a new home for their pet. Both need an account.
export const adoptLinks: NavLinkItem[] = [
  {
    name: "Your adoption requests",
    text: "Follow the pets you've asked to adopt",
    href: "/dashboard/sent-adoption-requests",
    icon: Send,
  },
];

export const rehomeLinks: NavLinkItem[] = [
  {
    name: "List a pet for adoption",
    text: "Post a pet in your care and choose its next home",
    href: "/dashboard/add-pet",
    icon: SquarePlus,
  },
  {
    name: "Your listed pets",
    text: "Edit a listing or mark a pet as adopted",
    href: "/dashboard/my-pets",
    icon: ClipboardList,
  },
  {
    name: "Requests for your pets",
    text: "Accept or decline people asking to adopt",
    href: "/dashboard/received-adoption-requests",
    icon: Inbox,
  },
];

// Campaigns: browsing is open to everyone; the rest need an account.
export const browseCampaigns: NavLinkItem = {
  name: "Browse campaigns",
  text: "Fund treatment and care for a pet in need",
  href: "/donation-campaigns",
  icon: HandHeart,
};

export const campaignMemberLinks: NavLinkItem[] = [
  { name: "Start a campaign", text: "Raise money for a pet in your care", href: "/dashboard/create-donation-campaign", icon: Megaphone },
  { name: "Your campaigns", text: "Edit, pause or follow what you've raised", href: "/dashboard/my-donation-campaigns", icon: HandCoins },
  { name: "Your donations", text: "See every gift you've made and ask for a refund", href: "/dashboard/my-donations", icon: ReceiptText },
];

export function isActive(word: Pick<NavWord, "href" | "match">, pathname: string | null) {
  if (word.href === "/") return pathname === "/";
  return word.match.some((m) => pathname?.startsWith(m));
}
