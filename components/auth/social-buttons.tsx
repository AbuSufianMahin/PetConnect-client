"use client";

import { useLayoutEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useAuthRedirect } from "@/hooks/use-auth-redirect";
import { getFirebaseAuthError } from "@/lib/firebase";
import { signInWithGoogle } from "@/lib/firebase-popup";
import { saveUser } from "@/lib/users";

const socialClass =
  "h-11 rounded-xl text-[0.9375rem]";

// Closing the popup is a choice, not a failure: no toast for these.
const cancelled = ["auth/popup-closed-by-user", "auth/cancelled-popup-request", "auth/user-cancelled"];

// Google sign-in, below the email form. Used on both login and register:
// a first sign-in creates the account, so the user is saved to the server each time (it skips duplicates).
export function SocialButtons() {
  const { isSigningIn, setIsSigningIn } = useAuth();
  const { redirectWithWelcome } = useAuthRedirect();
  const [isGoogleClicked, setIsGoogleClicked] = useState(false);

  // Next keeps a page you leave (hidden, not unmounted), so its state would come back with the spinner on.
  // This cleanup runs when the page is hidden after the redirect.
  useLayoutEffect(() => () => setIsGoogleClicked(false), []);

  // The flow: the button loads through the popup sign-in and saving the user, then redirects and welcomes.
  // isGoogleClicked shows its spinner; the shared isSigningIn disables every login button.
  // Both are switched off here only on failure. After a sign-in the button keeps loading until the next page
  // is on screen; the cleanup above switches it off then.
  const signIn = async () => {
    setIsGoogleClicked(true);
    setIsSigningIn(true);
    try {
      const { user } = await signInWithGoogle();
      const { isDuplicate } = await saveUser(user);
      redirectWithWelcome(isDuplicate ? "Welcome back to PetConnect!" : "Welcome to PetConnect!");
    } catch (error) {
      const code = (error as { code?: string }).code ?? "";
      if (!cancelled.includes(code)) {
        toast.error("Couldn't sign you in", { description: getFirebaseAuthError(code) });
      }
      setIsGoogleClicked(false);
      setIsSigningIn(false);
    }
  };

  return (
    <div className="mt-6">
      <div className="flex items-center gap-4 text-xs tracking-[0.08em] text-muted-foreground uppercase">
        <span aria-hidden className="h-px flex-1 bg-border" />
        or continue with
        <span aria-hidden className="h-px flex-1 bg-border" />
      </div>
      <Button
        type="button"
        variant="outline"
        className={`mt-4 w-full ${socialClass}`}
        disabled={isSigningIn}
        aria-busy={isGoogleClicked}
        onClick={signIn}
      >
        {isGoogleClicked ? <Loader2 aria-hidden className="size-5 animate-spin" /> : <FcGoogle aria-hidden className="size-5" />}
        Google
      </Button>
    </div>
  );
}
