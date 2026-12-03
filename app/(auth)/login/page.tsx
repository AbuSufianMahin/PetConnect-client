import type { Metadata } from "next";
import { AuthHeader } from "@/components/auth/auth-header";
import { LoginForm } from "@/components/auth/login/login-form";
import { SocialButtons } from "@/components/auth/social-buttons";

export const metadata: Metadata = {
  title: "Log in · PetConnect",
};

export default function LoginPage() {
  return (
    <>
      <AuthHeader
        title="Welcome back"
        text="Log in to follow your adoption requests, manage your listings and support a campaign."
      />
      <LoginForm />
      <SocialButtons />
    </>
  );
}
