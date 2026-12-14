import type { Metadata } from "next";

import { getTranslations } from "next-intl/server";
import { safeReturnPath } from "@ekklesiaio/ui/lib/return-path";

import { SignInForm } from "./_components/sign-in-form";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("SignInForm");

  return { title: t("title") };
}

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{
    email?: string;
    verified?: string;
    reset?: string;
    next?: string;
  }>;
}) {
  const { email, verified, reset, next } = await searchParams;
  const t = await getTranslations("SignInPage");

  const notice = reset
    ? t("notices.reset")
    : verified
      ? t("notices.verified")
      : null;

  return (
    <SignInForm
      initialEmail={email ?? null}
      notice={notice}
      returnTo={safeReturnPath(next) ?? "/"}
    />
  );
}
