"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { fieldClass } from "./form-field";

export function PasswordInput({ className, ...props }: Omit<React.ComponentProps<"input">, "type">) {
  const [shown, setShown] = useState(false);
  return (
    <div className="relative">
      {/* Edge adds its own reveal eye to password fields; hide it so only ours shows. */}
      <Input
        type={shown ? "text" : "password"}
        className={cn(fieldClass, "pr-13 [&::-ms-reveal]:hidden", className)}
        {...props}
      />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={shown ? "Hide password" : "Show password"}
        aria-pressed={shown}
        onClick={() => setShown((s) => !s)}
        // Centred with inset + auto margin, not a translate: the Button's pressed state sets its own translate.
        className="absolute inset-y-0 right-1.5 my-auto rounded-lg text-muted-foreground"
      >
        {shown ? <EyeOff /> : <Eye />}
      </Button>
    </div>
  );
}
