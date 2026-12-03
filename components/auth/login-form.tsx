"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useAuth } from "@/hooks/use-auth";
import { getFirebaseAuthError } from "@/lib/firebase";
import { getRedirectPath } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField, fieldClass } from "./form-field";
import { PasswordInput } from "./password-input";

type LoginValues = { email: string; password: string };

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>();
  const { signInEmailUser, isSigningIn, setIsSigningIn } = useAuth();
  const router = useRouter();

  const onSubmit = handleSubmit(async ({ email, password }) => {
    setIsSigningIn(true);
    try {
      await signInEmailUser(email, password);
      router.replace(getRedirectPath());
      toast.success("Welcome back to PetConnect!");
    } catch (error) {
      toast.error("Couldn't log you in", {
        description: getFirebaseAuthError((error as { code?: string }).code ?? ""),
      });
    } finally {
      setIsSigningIn(false);
    }
  });

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-4">

      <FormField id="email" label="Email" error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="name@example.com"
          className={fieldClass}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-note" : undefined}
          {...register("email", { required: "Enter your email" })}
        />
      </FormField>

      <FormField id="password" label="Password" error={errors.password?.message}>
        <PasswordInput
          id="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? "password-note" : undefined}
          {...register("password", { required: "Enter your password" })}
        />
      </FormField>

      <Button
        type="submit"
        disabled={isSigningIn}
        aria-busy={isSubmitting}
        // While signing in the button is disabled, the label stays put and the arrow turns into a spinner.
        className="mt-1 h-11 w-full rounded-xl text-[0.9375rem]"
      >
        Log in
        {isSubmitting ? (
          <Loader2 aria-hidden className="animate-spin" />
        ) : (
          <ArrowRight aria-hidden className="transition-transform duration-200 group-hover/button:translate-x-0.5" />
        )}
      </Button>
    </form>
  );
}
