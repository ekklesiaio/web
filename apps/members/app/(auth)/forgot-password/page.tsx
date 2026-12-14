import type { Metadata } from "next";

import { getTranslations } from "next-intl/server";

import { ForgotPasswordForm } from "./_components/forgot-password-form";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ForgotPasswordForm");

  return { title: t("title") };
}

export default async function ForgotPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;

  return <ForgotPasswordForm initialEmail={email ?? null} />;
}
