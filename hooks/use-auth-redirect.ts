"use client";

import { useEffect, useRef, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuth } from "@/hooks/use-auth";
import { getRedirectPath } from "@/lib/utils";

// After a sign-in: go to the ?redirect= page, and welcome the user once they're there.
// isRedirecting stays true until that page is on screen, so the button keeps loading meanwhile.
export function useAuthRedirect() {
  const router = useRouter();
  const { setIsSigningIn } = useAuth();
  const [isRedirecting, startTransition] = useTransition();
  const welcome = useRef<string | null>(null);

  useEffect(() => {
    // Fetched ahead, so the page can swap as soon as sign-in finishes.
    router.prefetch(getRedirectPath());
    // The form unmounts when the next page replaces the auth page: only then the toast shows
    // and the sign-in loading is switched off.
    return () => {
      if (!welcome.current) return;
      toast.success(welcome.current);
      setIsSigningIn(false);
    };
  }, [router, setIsSigningIn]);

  const redirectWithWelcome = (message: string) => {
    welcome.current = message;
    startTransition(() => router.replace(getRedirectPath()));
  };

  return { redirectWithWelcome, isRedirecting };
}
