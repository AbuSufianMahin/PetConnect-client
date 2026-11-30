export type Contributor = { name: string; photoURL?: string; totalAmount: number };

/*
  Three tiers, so rank reads before any number does:
  1st is a tall feature card, 2nd and 3rd are medium cards, 4th and 5th are compact rows.
  From lg: 1st fills the left column across both rows, 2nd and 3rd sit top right, 4th and 5th under them.
  Shared by the board and its loading skeleton so both lay out the same.
*/
export const boardGridClass =
  "mt-8 grid gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-4 lg:mt-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)_auto]";

export const slotClass = [
  "sm:col-span-2 lg:col-span-1 lg:row-span-2",
  "lg:col-start-2 lg:row-start-1",
  "lg:col-start-3 lg:row-start-1",
  "lg:col-start-2 lg:row-start-2",
  "lg:col-start-3 lg:row-start-2",
];

export const tierOf = (i: number) => (i === 0 ? 1 : i < 3 ? 2 : 3);
export const pad = (n: number) => String(n).padStart(2, "0");
