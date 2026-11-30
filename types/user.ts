export type Role = "user" | "admin";

// A document in the users collection. Dates are ISO strings.
export type User = {
  _id: string;
  name: string;
  email: string;
  photoURL: string;
  role: Role;
  role_created_at: string;
  role_updated_at: string;
  role_updated_by: string; // "default" at sign-up, then the admin's email
  isBanned: boolean;
  banned_at: string | null;
  banned_by: string | null;
};
