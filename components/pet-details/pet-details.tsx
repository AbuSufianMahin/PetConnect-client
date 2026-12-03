import Link from "next/link";
import { format } from "date-fns";
import { ArrowLeft, ArrowRight, Cake, CalendarDays, MapPin } from "lucide-react";
import sanitizeHtml from "sanitize-html";
import { listingKinds } from "@/components/pet-listing/listing-params";
import { Perforation } from "@/components/pets/perforation";
import { Band } from "@/components/shared/band";
import { Container } from "@/components/shared/container";
import { getListedPets, getPet } from "@/lib/pets-data";
import { formatAge, kindOf } from "@/lib/pets";
import { cn } from "@/lib/utils";
import { PetGallery } from "./pet-gallery";
import { SimilarPets } from "./similar-pets";

const statusLabel = { not_adopted: "Up for adoption", requested: "Adoption requested", adopted: "Adopted" };
// Open is green, waiting on a request is amber, closed is grey. The two live states breathe.
const statusDot = { not_adopted: "text-emerald-500", requested: "text-amber-500", adopted: "text-muted-foreground" };

// The story is HTML from the listing form's editor: keep text formatting and links, drop the rest.
const cleanStory = (html: string) =>
  sanitizeHtml(html, {
    allowedTags: ["p", "br", "strong", "em", "u", "s", "ul", "ol", "li", "h3", "blockquote", "a"],
    transformTags: { h1: "h3", h2: "h3" },
  });

/*
  One pet: its photos beside its name, facts and the way to adopt. Below, the carer's story beside a
  pass-shaped card that says how adopting works.
*/
export async function PetDetails({ params }: { params: Promise<{ petId: string }> }) {
  const { petId } = await params;
  const pet = await getPet(petId);

  if (!pet) {
    return (
      <Container className="py-24 text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">This pet&apos;s page is gone</h1>
        <p className="mt-2 text-muted-foreground">The person who listed it may have removed it.</p>
        <Link href="/pet-listing" className="mt-4 inline-flex min-h-11 items-center font-medium text-primary link-draw">
          Browse pets up for adoption
        </Link>
      </Container>
    );
  }

  const { icon: KindIcon, tint } = kindOf(pet.petCategory);
  const kind = listingKinds.find((k) => k.value === pet.petCategory) ?? listingKinds[listingKinds.length - 1];
  // DEMO until listings carry several photos: other pets of the same kind stand in for the extra pictures.
  // Same cached read as the "More cats" section. Delete this and pass pet.photos once the server sends them.
  const others = await getListedPets({ category: pet.petCategory, q: "", pages: 1, pageSize: 4 });
  const photos = pet.photos?.length
    ? pet.photos
    : [pet.photoURL, ...(others?.pets.filter((p) => p._id !== pet._id).map((p) => p.photoURL) ?? [])].slice(0, 5);

  const facts = [
    { icon: Cake, label: "Age", value: formatAge(pet.petAge)?.replace(/ old$/, "") },
    { icon: MapPin, label: "Area", value: pet.petLocation },
    { icon: CalendarDays, label: "Listed", value: format(new Date(pet.createdAt), "d MMM yyyy") },
  ].filter((fact) => fact.value);

  const action =
    pet.adoption_status === "not_adopted" ? (
      <Link
        href="/login"
        className="group inline-flex h-12 w-full items-center sm:w-auto justify-center gap-2 rounded-full bg-hero-accent px-6 font-semibold text-hero transition hover:-translate-y-px hover:brightness-105 active:translate-y-0"
      >
        Log in to adopt {pet.petName}
        <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
    ) : (
      <p className="font-medium">
        {pet.adoption_status === "adopted"
          ? `${pet.petName} has found a home.`
          : `Someone has asked to adopt ${pet.petName}. If they're declined, ${pet.petName} opens again.`}
      </p>
    );

  return (
    <>
      <Band tone="cool" topWave={false} className="z-10">
        <Container className="grid gap-8 pt-6 pb-12 sm:pt-8 sm:pb-16 lg:grid-cols-12 xl:gap-14">
          <div className="animate-rise lg:col-span-6">
            <PetGallery photos={photos} name={pet.petName} />
          </div>

          <div className="flex flex-col animate-rise delay-150 lg:col-span-6">
            <Link
              href="/pet-listing"
              className="group inline-flex min-h-11 items-center gap-2 self-start text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-0.5" />
              <span className="link-draw">All pets</span>
            </Link>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm font-medium xl:mt-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-card py-1 pr-3 pl-1">
                <span style={{ background: tint }} className="grid size-6 place-items-center rounded-full text-white">
                  <KindIcon aria-hidden className="size-3.5" />
                </span>
                {pet.petCategory}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5">
                <span aria-hidden className={cn("relative size-2", statusDot[pet.adoption_status])}>
                  {pet.adoption_status !== "adopted" && (
                    <span className="absolute inset-0 animate-breathe rounded-full bg-current" />
                  )}
                  <span className="absolute inset-0 rounded-full bg-current" />
                </span>
                {statusLabel[pet.adoption_status]}
              </span>
            </div>

            <h1 className="mt-4 text-[clamp(3rem,10vw,5.5rem)] leading-[0.95] font-semibold tracking-[-0.04em] wrap-anywhere">
              {pet.petName}
            </h1>
            <p className="mt-2 text-pretty text-muted-foreground md:mt-4 xl:text-lg">{pet.shortDescription}</p>

            <dl className="mt-4 divide-y-2 divide-dashed divide-foreground/10 border-y-2 border-dashed border-foreground/10">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center justify-between gap-4 py-3 xl:py-4">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <Icon aria-hidden className="size-4.5 shrink-0" strokeWidth={1.75} />
                    {label}
                  </dt>
                  <dd className="text-right text-lg font-medium">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">{action}</div>
          </div>
        </Container>
      </Band>

      <Band tone="warm" topWave={false} className="[--hole:var(--band-warm)]">
        <Container className="grid gap-12 pt-16 pb-20 sm:pt-24 sm:pb-28 lg:grid-cols-12 lg:items-start">
          {/* The carer's own words, set as a note: a big quote mark in the kind's colour, the opening line
              in full ink. */}
          <article className="relative rounded-3xl border bg-card p-6 sm:p-10 lg:col-span-7">
            <span
              aria-hidden
              style={{ color: tint }}
              className="absolute top-4 right-6 font-heading text-[8rem] leading-none opacity-25 select-none sm:right-10"
            >
              &rdquo;
            </span>
            <p className="flex items-center gap-2 font-medium" style={{ color: tint }}>
              <KindIcon aria-hidden className="size-5" strokeWidth={1.75} />
              In their carer&apos;s words
            </p>
            <h2 className="mt-3 text-[clamp(2rem,6vw,3.5rem)] leading-none tracking-[-0.03em]">About {pet.petName}</h2>
            <div
              className="prose mt-8 max-w-[62ch] sm:prose-lg dark:prose-invert prose-a:text-primary prose-strong:text-foreground [&>p:first-child]:text-foreground"
              dangerouslySetInnerHTML={{ __html: cleanStory(pet.longDescription) }}
            />
          </article>

          <aside className="overflow-hidden rounded-2xl border bg-card lg:sticky lg:top-24 lg:col-span-5 lg:col-start-8">
            <div className="p-6 sm:p-8">
              <h2 className="text-2xl font-semibold tracking-tight">How adopting works</h2>
              <ol className="mt-6 space-y-5">
                {[
                  ["Send a request", `Your name, phone number and address go to ${pet.petName}'s carer.`],
                  ["Hear back", "They accept or decline. Follow it under Your adoption requests."],
                  ["Take them home", "Once accepted, you arrange the hand-over together."],
                ].map(([title, text], i) => (
                  <li key={title} className="flex gap-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-muted text-sm font-semibold">
                      {i + 1}
                    </span>
                    <p className="text-muted-foreground">
                      <strong className="block font-semibold text-foreground">{title}</strong>
                      {text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="relative bg-muted/60 px-6 pt-8 pb-6 sm:px-8">
              <Perforation className="absolute inset-x-0 top-0" />
              {action}
            </div>
          </aside>
        </Container>
      </Band>

      <SimilarPets pet={pet} kind={kind} />
    </>
  );
}
