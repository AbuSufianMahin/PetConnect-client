"use client";

import { useAuth } from "@/hooks/use-auth";

// Dashboard links need an account: signed-in users get children, everyone else gets the guest note.
export function MemberOnly({ children, guest = null }: { children: React.ReactNode; guest?: React.ReactNode }) {
  const { user } = useAuth();
  return user ? children : guest;
}
