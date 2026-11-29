"use client";

import { ArrowRight } from "lucide-react";
import { useForm } from "react-hook-form";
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

  // Firebase email sign-in comes with the auth migration.
  const onSubmit = handleSubmit(async () => {});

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
        disabled={isSubmitting}
        className="mt-1 h-11 w-full rounded-xl text-[0.9375rem] hover:-translate-y-px hover:shadow-md hover:shadow-primary/20"
      >
        Log in
        <ArrowRight aria-hidden className="transition-transform duration-300 group-hover/button:translate-x-1" />
      </Button>
    </form>
  );
}
