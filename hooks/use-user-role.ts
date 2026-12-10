"use client";

import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { axiosPublic } from "@/lib/api";
import type { Role } from "@/types/user";

// The signed-in user's role from the server. Undefined while signed out or loading.
export function useUserRole() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["user-role", user?.email],
    enabled: !!user?.email,
    staleTime: 5 * 60_000,
    queryFn: async () => {
      const token = await user!.getIdToken();
      const { data } = await axiosPublic.get<{ role: Role }>("/users/role", {
        params: { email: user!.email },
        headers: { Authorization: `Bearer ${token}` },
      });
      return data.role;
    },
  });
}
