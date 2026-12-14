/// <reference types="next" />
import type messages from "./messages/en.json";
import type { Locale } from "./lib/locale-shared";

declare module "next-intl" {
  interface AppConfig {
    Locale: Locale;
    Messages: typeof messages;
  }
}
