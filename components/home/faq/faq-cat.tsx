"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import type { LottieRefCurrentProps } from "lottie-react";

// lottie-web touches window on import, so the player loads in the browser only.
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

const STILL_FRAME = 45;
const prefersStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function sync(player: LottieRefCurrentProps | null, inView: boolean) {
  if (!player) return;
  if (prefersStill()) player.goToAndStop(STILL_FRAME, true);
  else if (inView) player.play();
  else player.pause();
}

// The cat playing with yarn from the old site's assets. Its file (~125KB) is fetched only when the
// section nears the screen, and it plays only while visible; with reduced motion it holds one frame.
export function FaqCat() {
  const { ref, inView } = useInView({ rootMargin: "200px" });
  const [data, setData] = useState<object | null>(null);
  const lottieRef = useRef<LottieRefCurrentProps>(null);

  useEffect(() => {
    if (!inView || data) return;
    let live = true;
    fetch("/lottie/cat-with-yarn.json")
      .then((r) => r.json())
      .then((d) => live && setData(d))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [inView, data]);

  useEffect(() => sync(lottieRef.current, inView), [inView, data]);

  return (
    <div ref={ref} className="absolute inset-0">
      {data && (
        <Lottie
          lottieRef={lottieRef}
          animationData={data}
          loop
          autoplay={false}
          onDOMLoaded={() => sync(lottieRef.current, inView)}
          className="size-full animate-rise [--rise:8px] lg:scale-[1.3]"
          aria-hidden
        />
      )}
    </div>
  );
}
