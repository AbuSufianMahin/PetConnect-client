"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, ImagePlus, Loader2, Pencil, Plus } from "lucide-react";
import { useController, useForm } from "react-hook-form";
import { toast } from "sonner";
import { useAuth } from "@/hooks/use-auth";
import { useAuthRedirect } from "@/hooks/use-auth-redirect";
import { uploadImage } from "@/lib/cloudinary";
import { getFirebaseAuthError } from "@/lib/firebase";
import { saveUser } from "@/lib/users";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { FormField, fieldClass } from "../form-field";
import { PasswordInput } from "../password-input";
import { type PickedPhoto, PhotoCropDialog } from "./photo-crop-dialog";

type RegisterValues = {
  // The cropped photo, not the file picked: it's set when the crop is saved.
  photo: File | null;
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const strongPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/;

export function RegisterForm() {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({ defaultValues: { photo: null } });
  const { signUpEmailUser, updateUserProfile, isSigningIn, setIsSigningIn } = useAuth();
  const { redirectWithWelcome, isRedirecting } = useAuthRedirect();
  // Destructured: the React lint reads any property of `field` as a ref read during render, because `field` holds the ref.
  const {
    field: { ref: photoInputRef, name: photoName, onBlur: onPhotoBlur, onChange: setPhoto },
  } = useController({
    name: "photo",
    control,
    rules: { required: "Add a profile photo" },
  });

  // The picked file waits in the crop dialog; only the cropped result reaches the form and the preview.
  const [picked, setPicked] = useState<PickedPhoto | null>(null);
  useEffect(() => () => {
    if (picked) URL.revokeObjectURL(picked.src);
  }, [picked]);

  const [preview, setPreview] = useState<string | null>(null);
  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  // The account is created first, so a taken email stops before the photo is uploaded.
  const onSubmit = handleSubmit(async ({ photo, name, email, password }) => {
    setIsSigningIn(true);
    try {
      const { user } = await signUpEmailUser(email, password);
      // The photo is required, so it's here once the form is valid.
      const photoURL = await uploadImage(photo!, "users");
      await updateUserProfile(user, { displayName: name, photoURL });
      await saveUser(user);
      redirectWithWelcome("Welcome to PetConnect!");
    } catch (error) {
      toast.error("Couldn't create your account", {
        description: getFirebaseAuthError((error as { code?: string }).code ?? ""),
      });
      // Only on failure: after a sign-in the loading lasts until the next page is on screen.
      setIsSigningIn(false);
    }
  });

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-4">
      {/* The round photo picker sits beside the name; the file input stays hidden but focusable. */}
      <div className="grid gap-2">
        <div className="flex items-end gap-4">
          <label
            htmlFor="photo"
            className="group relative size-18 shrink-0 cursor-pointer rounded-full transition-[translate] duration-300 hover:-translate-y-px has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
          >
            <span
              className={cn(
                "relative grid size-full place-items-center overflow-hidden rounded-full border border-dashed bg-card text-muted-foreground transition-colors group-hover:border-primary/60 group-hover:text-primary",
                errors.photo ? "border-destructive" : "border-input",
              )}
            >
              {preview ? (
                <Image src={preview} alt="" fill unoptimized className="object-cover" />
              ) : (
                <ImagePlus aria-hidden className="size-5" />
              )}
            </span>
            <span
              aria-hidden
              className="absolute -right-0.5 -bottom-0.5 grid size-6 place-items-center rounded-full bg-primary text-primary-foreground ring-3 ring-background"
            >
              {preview ? <Pencil className="size-3" /> : <Plus className="size-3.5" />}
            </span>
            <span className="sr-only">{preview ? "Change profile photo" : "Add a profile photo"}</span>
            <input
              id="photo"
              type="file"
              accept="image/*"
              className="sr-only"
              aria-invalid={!!errors.photo}
              aria-describedby={errors.photo ? "photo-note" : undefined}
              ref={photoInputRef}
              name={photoName}
              onBlur={onPhotoBlur}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setPicked({ src: URL.createObjectURL(file), name: file.name });
                // Cleared so picking the same file again still opens the cropper.
                e.target.value = "";
              }}
            />
          </label>

          <PhotoCropDialog
            photo={picked}
            onCancel={() => setPicked(null)}
            onSave={(file) => {
              setPhoto(file);
              setPreview(URL.createObjectURL(file));
              setPicked(null);
            }}
          />

          <div className="min-w-0 flex-1">
            <FormField id="name" label="Name" error={errors.name?.message}>
              <Input
                id="name"
                autoComplete="name"
                placeholder="e.g. Sara Ahmed"
                className={fieldClass}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-note" : undefined}
                {...register("name", { required: "Enter your name" })}
              />
            </FormField>
          </div>
        </div>
        {errors.photo && (
          <p id="photo-note" className="text-sm text-destructive">
            {errors.photo.message}
          </p>
        )}
      </div>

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

      <div className="grid gap-2">
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-3">
          <FormField id="password" label="Password" error={errors.password?.message}>
            <PasswordInput
              id="password"
              autoComplete="new-password"
              placeholder="Create a password"
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "password-note password-rule" : "password-rule"}
              {...register("password", {
                required: "Choose a password",
                minLength: { value: 8, message: "Use 8 or more characters" },
                pattern: { value: strongPassword, message: "Doesn't meet the rule below" },
              })}
            />
          </FormField>

          <FormField id="confirmPassword" label="Confirm password" error={errors.confirmPassword?.message}>
            <PasswordInput
              id="confirmPassword"
              autoComplete="new-password"
              placeholder="Repeat password"
              aria-invalid={!!errors.confirmPassword}
              aria-describedby={errors.confirmPassword ? "confirmPassword-note" : undefined}
              {...register("confirmPassword", {
                required: "Type it again",
                validate: (value, values) => value === values.password || "Passwords don't match",
              })}
            />
          </FormField>
        </div>
        <p id="password-rule" className="text-[0.8125rem] text-muted-foreground">
          Use 8+ characters: upper and lower case, a number and a symbol.
        </p>
      </div>

      <Button
        type="submit"
        disabled={isSigningIn}
        aria-busy={isSubmitting || isRedirecting}
        className="mt-1 h-11 w-full rounded-xl text-[0.9375rem]"
      >
        Create account
        {isSubmitting || isRedirecting ? (
          <Loader2 aria-hidden className="animate-spin" />
        ) : (
          <ArrowRight aria-hidden className="transition-transform duration-200 group-hover/button:translate-x-0.5" />
        )}
      </Button>
    </form>
  );
}
