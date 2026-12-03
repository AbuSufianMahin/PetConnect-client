"use client";

import { createContext, useEffect, useState } from "react";
import {
  GithubAuthProvider,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
  type UserCredential,
} from "firebase/auth";
import { auth } from "@/lib/firebase";

export type SocialProvider = "google" | "github";

export type AuthContextValue = {
  user: User | null;
  isAuthLoading: boolean;
  // True while any login (email, Google or GitHub) is running, so every login button can be disabled.
  isSigningIn: boolean;
  setIsSigningIn: (signingIn: boolean) => void;
  signInEmailUser: (email: string, password: string) => Promise<UserCredential>;
  signInWithSocial: (provider: SocialProvider) => Promise<UserCredential>;
  logOutUser: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

const providers = { google: new GoogleAuthProvider(), github: new GithubAuthProvider() };

const signInEmailUser = (email: string, password: string) => signInWithEmailAndPassword(auth, email, password);
const signInWithSocial = (provider: SocialProvider) => signInWithPopup(auth, providers[provider]);
const logOutUser = () => signOut(auth);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [isSigningIn, setIsSigningIn] = useState(false);

  // Firebase restores the session from the browser and reports every sign-in and sign-out here.
  useEffect(
    () =>
      onAuthStateChanged(auth, (current) => {
        setUser(current);
        setIsAuthLoading(false);
      }),
    [],
  );

  return (
    <AuthContext
      value={{ user, isAuthLoading, isSigningIn, setIsSigningIn, signInEmailUser, signInWithSocial, logOutUser }}
    >
      {children}
    </AuthContext>
  );
}
