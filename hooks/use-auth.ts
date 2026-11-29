"use client";

// Placeholder until the Firebase AuthProvider is migrated from the React app.
// The navbar reads only these fields, so swapping the source later is one change.
export type AuthUser = {
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
};

export function useAuth(): { user: AuthUser | null; logOutUser: () => Promise<void> } {
  return { user: null, logOutUser: async () => {} };
}
