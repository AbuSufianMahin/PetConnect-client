import Image from "next/image";
import { Container } from "@/components/shared/container";
import { chapters } from "./chapters";
import { MissionHead } from "./mission-head";

export function MissionAtRest() {
  return (
    <section aria-labelledby="mission-title" className="pt-10 pb-8 sm:pt-16 sm:pb-12 lg:pt-20">
      <Container>
        <MissionHead />
        <ol className="mt-10 grid gap-10 sm:mt-14 sm:grid-cols-3 sm:gap-6">
          {chapters.map((c) => (
            <li key={c.title}>
              <div className="relative aspect-16/10 overflow-hidden rounded-2xl bg-muted sm:aspect-4/5">
                <Image
                  src={c.src}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: c.position }}
                />
              </div>
              <h3 className="mt-5 text-xl leading-[1.2] font-normal tracking-[-0.02em] sm:text-2xl">
                {c.title}
              </h3>
              <p className="mt-2 text-pretty text-muted-foreground">{c.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
