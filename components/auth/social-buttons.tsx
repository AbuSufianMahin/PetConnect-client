"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import type { User } from "firebase/auth";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { SocialProvider } from "@/components/providers/auth-provider";
import { useAuth } from "@/hooks/use-auth";
import { axiosPublic } from "@/lib/api";
import { getFirebaseAuthError } from "@/lib/firebase";
import { getRedirectPath } from "@/lib/utils";

const socialClass =
  "h-11 rounded-xl bg-card text-[0.9375rem] hover:-translate-y-px hover:bg-card hover:shadow-sm dark:bg-card dark:hover:bg-card";

// Closing the popup is a choice, not a failure: no toast for these.
const cancelled = ["auth/popup-closed-by-user", "auth/cancelled-popup-request", "auth/user-cancelled"];

// Saves the user to the server; isDuplicate tells a returning user from a new one.
async function saveUser(user: User) {
  const now = new Date().toISOString();
  const { data } = await axiosPublic.post<{ isDuplicate: boolean }>("/users", {
    name: user.displayName,
    email: user.email,
    photoURL: user.photoURL,
    role: "user",
    role_created_at: now,
    role_updated_at: now,
    role_updated_by: "default",
    isBanned: false,
    banned_at: null,
    banned_by: null,
  });
  return data;
}

// Google and GitHub sign-in, below the email form. Used on both login and register:
// a first sign-in creates the account, so the user is saved to the server each time (it skips duplicates).
export function SocialButtons() {
  const { signInWithSocial, isSigningIn, setIsSigningIn } = useAuth();
  const router = useRouter();
  const [isGoogleClicked, setIsGoogleClicked] = useState(false);
  const [isGithubClicked, setIsGithubClicked] = useState(false);

  // The flow: the button loads through the popup sign-in and saving the user, then redirects and welcomes.
  // Each button has its own loading state for its spinner; the shared isSigningIn disables every login button.
  // Both are switched off in finally whether sign-in worked or not.
  const signIn = async (provider: SocialProvider, setClicked: (clicked: boolean) => void) => {
    setClicked(true);
    setIsSigningIn(true);
    try {
      const { user } = await signInWithSocial(provider);
      const { isDuplicate } = await saveUser(user);
      router.replace(getRedirectPath());
      toast.success(isDuplicate ? "Welcome back to PetConnect!" : "Welcome to PetConnect!");
    } catch (error) {
      const code = (error as { code?: string }).code ?? "";
      if (!cancelled.includes(code)) {
        toast.error("Couldn't sign you in", { description: getFirebaseAuthError(code) });
      }
    } finally {
      setClicked(false);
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
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Button
          type="button"
          variant="outline"
          className={socialClass}
          disabled={isSigningIn}
          aria-busy={isGoogleClicked}
          onClick={() => signIn("google", setIsGoogleClicked)}
        >
          {isGoogleClicked ? <Loader2 aria-hidden className="size-5 animate-spin" /> : <FcGoogle aria-hidden className="size-5" />}
          Google
        </Button>
        <Button
          type="button"
          variant="outline"
          className={socialClass}
          disabled={isSigningIn}
          aria-busy={isGithubClicked}
          onClick={() => signIn("github", setIsGithubClicked)}
        >
          {isGithubClicked ? <Loader2 aria-hidden className="size-5 animate-spin" /> : <FaGithub aria-hidden className="size-5" />}
          GitHub
        </Button>
      </div>
    </div>
  );
}
