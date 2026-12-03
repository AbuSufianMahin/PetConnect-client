import type { User } from "firebase/auth";
import { axiosPublic } from "@/lib/api";

// Saves the user to the server; isDuplicate tells a returning user from a new one.
export async function saveUser(user: User) {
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
