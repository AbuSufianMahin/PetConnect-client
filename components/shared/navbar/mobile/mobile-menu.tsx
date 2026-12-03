"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { inkOutline } from "../ink";

const loadSheet = () => import("./mobile-menu-sheet").then((m) => m.MobileMenuSheet);
const MobileMenuSheet = dynamic(loadSheet, { ssr: false });

// Phones and tablets: the menu button. The sheet's code is fetched once the page is idle (and only below lg,
// where the button shows), so it stays out of the first download and the first tap still opens it at once.
export function MobileMenu({ toggleClass }: { toggleClass: string }) {
  const [open, setOpen] = useState(false);
  // Mounted on the first tap and kept, so the sheet can play its closing animation.
  const [used, setUsed] = useState(false);

  useEffect(() => {
    if (matchMedia("(min-width: 64rem)").matches) return;
    if (!("requestIdleCallback" in window)) {
      const t = setTimeout(loadSheet, 1500);
      return () => clearTimeout(t);
    }
    const id = requestIdleCallback(() => loadSheet());
    return () => cancelIdleCallback(id);
  }, []);

  return (
    <>
      <Button
        variant="outline"
        size="icon-lg"
        className={cn(inkOutline, "lg:hidden")}
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          setUsed(true);
          setOpen(true);
        }}
      >
        <Menu aria-hidden />
      </Button>
      {used && <MobileMenuSheet open={open} onOpenChange={setOpen} toggleClass={toggleClass} />}
    </>
  );
}
