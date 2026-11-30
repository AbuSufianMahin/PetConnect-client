import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { AuthUser } from "@/hooks/use-auth";

export function UserAvatar({ user }: { user: AuthUser }) {
  return (
    <Avatar size="lg">
      {user.photoURL && <AvatarImage src={user.photoURL} alt="" referrerPolicy="no-referrer" />}
      <AvatarFallback>{(user.displayName || user.email || "?").charAt(0).toUpperCase()}</AvatarFallback>
    </Avatar>
  );
}
