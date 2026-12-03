"use client";

import { createContext, useEffect, useState } from "react";
import type { User, UserCredential } from "firebase/auth";

export type AuthContextValue = {
  user: User | null;
  isAuthLoading: boolean;
  // True while any login (email, Google or GitHub) is running, so every login button can be disabled.
  isSigningIn: boolean;
  setIsSigningIn: (signingIn: boolean) => void;
  signInEmailUser: (email: string, password: string) => Promise<UserCredential>;
  logOutUser: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

// Firebase is fetched with import(), after the page has loaded, so it is not part of any page's first download.
// Google and GitHub sign-in live in lib/firebase-popup.ts, imported by the login buttons themselves.
const loadFirebase = () => import("@/lib/firebase");

const signInEmailUser = async (email: string, password: string) => (await loadFirebase()).signInEmail(email, password);
const logOutUser = async () => (await loadFirebase()).logOut();

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [isSigningIn, setIsSigningIn] = useState(false);

  // Firebase restores the session from the browser and reports every sign-in and sign-out here.
  useEffect(() => {
    let stop: (() => void) | undefined;
    let unmounted = false;
    loadFirebase().then(({ watchAuth }) => {
      if (unmounted) return;
      stop = watchAuth((current) => {
        setUser(current);
        setIsAuthLoading(false);
      });
    });
    return () => {
      unmounted = true;
      stop?.();
    };
  }, []);

  return (
    <AuthContext value={{ user, isAuthLoading, isSigningIn, setIsSigningIn, signInEmailUser, logOutUser }}>
      {children}
    </AuthContext>
  );
}
