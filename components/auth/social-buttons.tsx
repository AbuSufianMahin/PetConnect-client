import { FaGithub } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { Button } from "@/components/ui/button";

const socialClass =
  "h-11 rounded-xl bg-card text-[0.9375rem] hover:-translate-y-px hover:bg-card hover:shadow-sm dark:bg-card dark:hover:bg-card";

// Google and GitHub sign-in, below the email form.
// Not wired yet: the Firebase providers arrive with the auth migration.
export function SocialButtons() {
  return (
    <div className="mt-6">
      <div className="flex items-center gap-4 text-xs tracking-[0.08em] text-muted-foreground uppercase">
        <span aria-hidden className="h-px flex-1 bg-border" />
        or continue with
        <span aria-hidden className="h-px flex-1 bg-border" />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Button type="button" variant="outline" className={socialClass}>
          <FcGoogle aria-hidden className="size-5" />
          Google
        </Button>
        <Button type="button" variant="outline" className={socialClass}>
          <FaGithub aria-hidden className="size-5" />
          GitHub
        </Button>
      </div>
    </div>
  );
}
