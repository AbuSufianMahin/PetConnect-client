import { CircleHelp, PawPrint, UserRound } from "lucide-react";
import { Container } from "@/components/shared/container";
import { FaqCat } from "./faq-cat";
import { type Faq, FaqList } from "./faq-list";

// Every answer matches how the app works: several people can request one pet, the owner accepts or
// rejects each, and requests lock once a pet has 5-10, the adopter can cancel
// theirs, a campaign has a goal and a deadline, and card payments go through Stripe.
const faqs: Faq[] = [
  {
    q: "Does it cost anything to adopt?",
    a: "No, adopting and listing are both free. If an owner asks for a fee, that's between you and them.",
  },
  {
    q: "What happens after I send a request?",
    a: "The owner gets it along with any others for that pet, and accepts or turns down each one. Once a pet has a few requests, new ones are closed.",
  },
  {
    q: "Can I change my mind?",
    a: "Sure. Cancel the request from your dashboard and it's gone from the owner's list.",
  },
  {
    q: "How do I find a home for my pet?",
    a: "Add them from your dashboard with a photo, their age and a pickup spot. Edit or remove them any time.",
  },
  {
    q: "Can I raise money for a pet?",
    a: "Yes. Start a campaign from your dashboard with the pet's story, how much you need, and an end date.",
  },
  {
    q: "Is paying by card safe?",
    a: "Yes. Stripe handles the payment, and we never see or store your card details.",
  },
];

export function FAQ() {
  return (
    <section aria-labelledby="faq-title" className="pt-10 sm:pt-16 lg:pt-20 xl:pb-12">
      <Container>
        <div className="grid gap-x-8 gap-y-3 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-primary">
              <CircleHelp aria-hidden className="size-4.5 shrink-0 sm:size-6" strokeWidth={1.75} />
              <p className="text-base font-medium sm:text-xl">FAQ</p>
              <span aria-hidden className="h-px flex-1 bg-primary/30" />
            </div>
            <h2
              id="faq-title"
              className="mt-2 text-[clamp(1.625rem,6vw,3rem)] leading-[1.05] font-normal tracking-[-0.03em] text-balance sm:mt-3 lg:text-6xl"
            >
              What people usually ask
            </h2>
          </div>
          <p className="max-w-xl text-[0.9375rem] text-pretty text-muted-foreground sm:text-lg lg:col-span-5">
            Adopting, listing a pet, and donating to a campaign.
          </p>
        </div>

        {/* From lg, two rows: the closed list, then the room for one open answer. FaqList spans both as a
            subgrid; the picture takes the first. No row gap, so the room sits right under the list. */}
        <div className="mt-6 grid gap-8 sm:mt-10 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
          <div className="lg:col-span-5">
            {/* The cat on a violet ground with two chat bubbles floating over it, taken from the list beside it.
                From lg it fills the first row, which the closed list sets, so it is as tall as the closed list;
                the room kept for an open answer is the second row, beside it, so the picture never changes size. */}
            <div className="relative mx-auto aspect-5/4 w-full max-w-md overflow-hidden rounded-[2rem] bg-[color-mix(in_oklab,var(--primary)_8%,var(--card))] sm:aspect-square lg:aspect-auto lg:h-full lg:max-w-none">
              <span
                aria-hidden
                className="pointer-events-none absolute -top-16 -right-6 font-heading text-[18rem] leading-none text-primary/[0.07] select-none"
              >
                ?
              </span>
              <FaqCat />
              {/* Two people talking: the adopter asks on the left, the owner answers on the right, each with an avatar. */}
              <div
                aria-hidden
                className="absolute top-5 left-5 flex max-w-[75%] animate-bob items-end gap-2 motion-reduce:animate-none sm:top-8 sm:left-8"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-border bg-secondary text-muted-foreground shadow-sm sm:size-9">
                  <UserRound className="size-4 sm:size-4.5" strokeWidth={2} />
                </span>
                <span className="min-w-0 rounded-2xl rounded-bl-sm border border-border bg-card px-3.5 py-2 text-sm font-medium shadow-sm sm:text-base">
                  Can I change my mind?
                </span>
              </div>
              <div
                aria-hidden
                className="absolute right-5 bottom-5 flex max-w-[85%] animate-bob flex-row-reverse items-end gap-2 [animation-delay:-2.5s] motion-reduce:animate-none sm:right-8 sm:bottom-8"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary/20 text-primary shadow-sm ring-1 ring-primary/30 sm:size-9">
                  <UserRound className="size-4 sm:size-4.5" strokeWidth={2} />
                </span>
                <span className="flex min-w-0 items-center gap-2 rounded-2xl rounded-br-sm bg-primary px-3.5 py-2 text-sm text-primary-foreground shadow-md sm:text-base">
                  <PawPrint className="size-4 shrink-0" strokeWidth={2} />
                  Sure, just cancel the request.
                </span>
              </div>
            </div>
          </div>
          <FaqList items={faqs} className="lg:col-span-7 lg:row-span-2" />
        </div>
      </Container>
    </section>
  );
}
