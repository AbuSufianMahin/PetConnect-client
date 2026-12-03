import { browserPopupRedirectResolver, GithubAuthProvider, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "@/lib/firebase";

// Google and GitHub sign-in. Kept apart from lib/firebase.ts so the popup code ships only with the login and
// register pages. It is imported directly there, not loaded on click, so the popup opens inside the click and
// is not blocked.
export type SocialProvider = "google" | "github";

const providers = { google: new GoogleAuthProvider(), github: new GithubAuthProvider() };

export const signInWithSocial = (provider: SocialProvider) =>
  signInWithPopup(auth, providers[provider], browserPopupRedirectResolver);
