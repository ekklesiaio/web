import type { Metadata } from "next";

import { getTranslations } from "next-intl/server";

import { SignUpForm } from "./_components/sign-up-form";

import { safeReturnPath } from "@/lib/return-path";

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
