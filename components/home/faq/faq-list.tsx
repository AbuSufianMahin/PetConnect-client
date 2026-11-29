import { Plus } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export type Faq = { q: string; a: string };

const pad = (n: number) => String(n).padStart(2, "0");

const listClass =
  "gap-2.5 overflow-visible rounded-none border-0 **:data-[slot=accordion-content]:px-5 sm:**:data-[slot=accordion-content]:px-6";
// An open answer's box and text. The hidden answers that size the reserve use the same two, so they wrap alike.
// Below md the answer drops the indent under the number and sets tighter, so it wraps to fewer lines and the
// reserve it sizes stays small on a phone.
const answerBox = "pb-4 md:pb-5 md:pl-11";
const answerText =
  "max-w-2xl text-[0.9375rem] leading-[1.375rem] text-pretty text-muted-foreground sm:text-base md:leading-6";

function Questions({ items }: { items: Faq[] }) {
  return items.map(({ q, a }, i) => (
    <AccordionItem
      key={q}
      value={q}
      className="rounded-2xl border border-border bg-card transition-[border-color,box-shadow] duration-300 not-last:border-b hover:border-foreground/20 data-open:border-primary/35 data-open:bg-card data-open:shadow-[0_18px_40px_-24px_color-mix(in_oklab,var(--primary)_55%,transparent)]"
    >
      <AccordionTrigger className="items-center gap-4 rounded-2xl px-5 py-4 text-base hover:no-underline focus-visible:ring-2 focus-visible:ring-ring/50 sm:px-6 sm:py-4.5 sm:text-lg **:data-[slot=accordion-trigger-icon]:hidden">
        <span
          aria-hidden
          className="w-7 shrink-0 font-heading text-sm text-muted-foreground tabular-nums transition-colors group-aria-expanded/accordion-trigger:text-primary sm:text-base"
        >
          {pad(i + 1)}
        </span>
        <span className="flex-1">{q}</span>
        <span
          aria-hidden
          className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary text-foreground transition-colors duration-300 group-aria-expanded/accordion-trigger:bg-primary group-aria-expanded/accordion-trigger:text-primary-foreground"
        >
          <Plus
            className="size-4 transition-transform duration-300 group-aria-expanded/accordion-trigger:rotate-45"
            strokeWidth={2}
          />
        </span>
      </AccordionTrigger>
      <AccordionContent className={answerBox}>
        <p className={answerText}>{a}</p>
      </AccordionContent>
    </AccordionItem>
  ));
}

/*
  The stock shadcn accordion as a stack of cards, all closed at first, one open at a time. The box always
  keeps room for one open answer, so opening or closing a question never moves the picture or the next
  section, not even while the answer animates. Two hidden layers give the box its two rows: the same list
  closed, then every answer stacked in one cell (as tall as the longest at the current width). The real
  list lies over both and opens into the second row. From lg the box is a subgrid of the FAQ grid, so the
  picture beside it fills the first row: exactly as tall as the closed list.
*/
export function FaqList({ items, className }: { items: Faq[]; className?: string }) {
  return (
    <div className={cn("grid lg:grid-rows-subgrid", className)}>
      <Accordion className={cn(listClass, "col-start-1 row-span-2 row-start-1 self-start")}>
        <Questions items={items} />
      </Accordion>
      <div aria-hidden inert className="invisible col-start-1 row-start-1">
        <Accordion className={listClass}>
          <Questions items={items} />
        </Accordion>
      </div>
      {/* An open answer's panel: the card's 1px border and the panel padding listClass sets. */}
      <div aria-hidden inert className="invisible col-start-1 row-start-2 border-x border-transparent px-5 sm:px-6">
        <div className={cn("grid", answerBox)}>
          {items.map(({ q, a }) => (
            <p key={q} className={cn(answerText, "col-start-1 row-start-1")}>
              {a}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
