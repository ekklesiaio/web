import type { Metadata } from "next";

import { getTranslations } from "next-intl/server";

import { ResetPasswordForm } from "./_components/reset-password-form";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ResetPasswordForm");

  return { title: t("title") };
}

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string; error?: string }>;
}) {
  const { token, error } = await searchParams;

  return (
    <ResetPasswordForm invalidLink={Boolean(error)} token={token ?? null} />
  );
}
