import type { Metadata } from "next";
import { AuthHeader } from "@/components/auth/auth-header";
import { RegisterForm } from "@/components/auth/register/register-form";
import { SocialButtons } from "@/components/auth/social-buttons";

export const metadata: Metadata = {
  title: "Create an account · PetConnect",
};

export default function RegisterPage() {
  return (
    <>
      <AuthHeader
        title="Create your account"
        text="Adopt a pet, list one for rehoming, or donate to a campaign."
      />
      <RegisterForm />
      <SocialButtons />
    </>
  );
}
