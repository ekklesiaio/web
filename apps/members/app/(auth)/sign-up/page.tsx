import type { Metadata } from "next";

import { getTranslations } from "next-intl/server";
import { safeReturnPath } from "@ekklesiaio/ui/lib/return-path";

import { SignUpForm } from "./_components/sign-up-form";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("SignUpForm");

  return { title: t("title") };
}

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; next?: string }>;
}) {
  const { email, next } = await searchParams;

  return (
    <SignUpForm
      initialEmail={email ?? null}
      returnTo={safeReturnPath(next) ?? "/"}
    />
  );
}
