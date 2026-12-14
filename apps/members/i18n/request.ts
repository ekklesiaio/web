import { getRequestConfig } from "next-intl/server";
import { getLocale } from "@ekklesiaio/ui/lib/locale";

/**
 * next-intl's per-request config, found by the plugin in next.config.mjs.
 * There is no locale in the URL, so the language comes from our own
 * getLocale() (cookie → Accept-Language → "en"), the same value that sets
 * `<html lang>`.
 *
 * Only the active language's messages are imported, and only on the server.
 * What reaches the browser is decided separately, by the NextIntlClientProvider
 * in app/layout.tsx.
 */
export default getRequestConfig(async () => {
  const locale = await getLocale();
  const [uiMessages, appMessages] = await Promise.all([
    import(`@ekklesiaio/ui/messages/${locale}.json`).then((m) => m.default),
    import(`../messages/${locale}.json`).then((m) => m.default),
  ]);

  return {
    locale,
    messages: { ...uiMessages, ...appMessages },
  };
});
