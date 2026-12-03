import { getApp, getApps, initializeApp } from "firebase/app";
import {
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  indexedDBLocalPersistence,
  initializeAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Reuse the app across hot reloads instead of initialising it twice.
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// initializeAuth instead of getAuth: getAuth also bundles the Google popup code into every page.
// The popup code is added only where it is used (lib/firebase-popup.ts). The same storage as getAuth's
// default, so existing sessions carry over. Calling it again with the same options returns the same instance.
export const auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] });

// What the auth provider needs. It loads this file with import(), so Firebase is not in any page's first download.
export const watchAuth = (onChange: (user: User | null) => void) => onAuthStateChanged(auth, onChange);
export const signInEmail = (email: string, password: string) => signInWithEmailAndPassword(auth, email, password);
export const signUpEmail = (email: string, password: string) => createUserWithEmailAndPassword(auth, email, password);
export const updateUserProfile = (user: User, profile: { displayName: string; photoURL: string }) =>
  updateProfile(user, profile);
export const logOut = () => signOut(auth);

// Firebase error codes, in words a person can act on.
export function getFirebaseAuthError(code: string) {
  switch (code) {
    case "auth/user-cancelled":
    case "auth/popup-closed-by-user":
      return "You cancelled the sign-in.";
    case "auth/email-already-in-use":
      return "This email is already registered.";
    case "auth/invalid-email":
      return "Enter a valid email address.";
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "That email and password don't match. Try again.";
    case "auth/too-many-requests":
      return "Too many attempts. Wait a moment and try again.";
    case "auth/user-disabled":
      return "This account has been disabled.";
    case "auth/network-request-failed":
      return "Network error. Check your connection and try again.";
    case "auth/account-exists-with-different-credential":
      return "This email already has an account with another sign-in method. Use that one first.";
    default:
      return "Something went wrong. Please try again.";
  }
}
