"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// A thin bar across the top of the window while a link click loads the next page. It starts on a click on an
// internal link to another path and finishes when the path changes. All motion is CSS (scale and opacity on
// one element, switched by data-state), so a navigation costs no React renders and no timers. The bar only
// becomes visible after 150ms, so prefetched pages that open at once never flash it.
export function NavigationProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const bar = barRef.current!;

    // Next's Link calls preventDefault on the click to navigate itself, so defaultPrevented isn't checked here.
    function onClick(e: MouseEvent) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest("a");
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;

      // Back to the start without a transition, then creep toward 90%.
      bar.dataset.state = "idle";
      void bar.offsetWidth;
      bar.dataset.state = "loading";
    }

    // After the finish fades out, go back to idle so the next start begins at 0.
    function onTransitionEnd(e: TransitionEvent) {
      if (e.propertyName === "opacity" && bar.dataset.state === "done") bar.dataset.state = "idle";
    }

    document.addEventListener("click", onClick);
    bar.addEventListener("transitionend", onTransitionEnd);
    return () => {
      document.removeEventListener("click", onClick);
      bar.removeEventListener("transitionend", onTransitionEnd);
    };
  }, []);

  useEffect(() => {
    const bar = barRef.current!;
    if (bar.dataset.state === "loading") bar.dataset.state = "done";
  }, [pathname]);

  return (
    <div
      ref={barRef}
      aria-hidden
      data-state="idle"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.75 origin-left scale-x-0 bg-hero-accent opacity-0 data-[state=done]:scale-x-100 data-[state=loading]:scale-x-90 data-[state=loading]:opacity-100 data-[state=done]:[transition:scale_200ms_ease-out,opacity_300ms_200ms] data-[state=loading]:[transition:scale_10s_ease-out,opacity_0s_150ms]"
    />
  );
}
