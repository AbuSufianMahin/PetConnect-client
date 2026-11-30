import { Footprints, House } from "lucide-react";
import { Container } from "@/components/shared/container";
import { AdoptionTrail, type Step } from "./adoption-trail";
import { DecidePreview } from "./decide-preview";
import { FindPreview } from "./find-preview";
import { HomePreview } from "./home-preview";
import { RequestPreview } from "./request-preview";
import { StoryPreview } from "./story-preview";

// Every claim here matches what the app does: only unadopted pets are listed, a request asks for a phone
// number and address and marks the pet as requested, the owner accepts or rejects it from the dashboard,
// and the adopter can cancel it from theirs.
const steps: Step[] = [
  {
    title: "Find a pet",
    text: "Browse by kind or search by name or location. The listing only shows pets that are still waiting for a home.",
    preview: <FindPreview />,
  },
  {
    title: "Read their story",
    text: "Each pet's page gives its age, where to pick it up, and the story written by the person caring for it now.",
    preview: <StoryPreview />,
  },
  {
    title: "Send a request",
    text: "Sign in, add your phone number and address, and send it. The pet is held for you, so no one else can request it meanwhile.",
    preview: <RequestPreview />,
  },
  {
    title: "The owner decides",
    text: "The owner sees your request in their dashboard and accepts or rejects it. Changed your mind? Cancel it from yours.",
    preview: <DecidePreview />,
  },
  {
    title: "Bring them home",
    text: "Once accepted, the pet is marked adopted and leaves the listing. Collect them from the pickup location on their page.",
    preview: <HomePreview />,
    marker: <House className="size-4.5" strokeWidth={2} />,
  },
];

// Server-rendered: only the trail and the steps' lit state run on the client.
export function AdoptionPath() {
  return (
    <section aria-labelledby="adoption-path-title" className="pt-10 pb-8 sm:pt-16 sm:pb-12 lg:pt-20">
      <Container>
        <div className="grid gap-x-8 gap-y-3 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-primary">
              <Footprints aria-hidden className="size-4.5 shrink-0 sm:size-6" strokeWidth={1.75} />
              <p className="text-base font-medium sm:text-xl">How adoption works</p>
              <span aria-hidden className="h-px flex-1 bg-primary/30" />
            </div>
            <h2
              id="adoption-path-title"
              className="mt-2 text-[clamp(1.625rem,6vw,3rem)] leading-[1.05] sm:mt-3 font-normal tracking-[-0.03em] text-balance lg:text-6xl"
            >
              Five steps from a listing to home
            </h2>
          </div>
          <p className="max-w-xl text-[0.9375rem] text-pretty text-muted-foreground sm:text-lg lg:col-span-5">
            No one in between: you deal with the person caring for the pet, and you can follow your
            request from your dashboard the whole way.
          </p>
        </div>

        <AdoptionTrail steps={steps} />
      </Container>
    </section>
  );
}
