import { browserPopupRedirectResolver, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "@/lib/firebase";

// Google sign-in. Kept apart from lib/firebase.ts so the popup code ships only with the login and
// register pages. It is imported directly there, not loaded on click, so the popup opens inside the click and
// is not blocked.
export const signInWithGoogle = () => signInWithPopup(auth, new GoogleAuthProvider(), browserPopupRedirectResolver);
