"use client";

import { useContext } from "react";
import { AuthContext } from "@/components/providers/auth-provider";

// The fields the UI reads from the signed-in user; Firebase's User satisfies it.
export type AuthUser = {
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
};

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
