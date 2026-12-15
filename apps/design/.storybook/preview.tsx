import "./preview.css";

import type { Preview } from "@storybook/nextjs-vite";
import type { Locale } from "@ekklesiaio/ui/lib/locale-shared";

import { useEffect, useMemo } from "react";
import { I18nProvider } from "@heroui/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NextIntlClientProvider } from "next-intl";
import { ThemeProvider } from "next-themes";
import { UserProvider } from "@ekklesiaio/ui/lib/contexts/user-context";
import uiEn from "@ekklesiaio/ui/messages/en.json";
import uiEs from "@ekklesiaio/ui/messages/es.json";

import membersEn from "../../members/messages/en.json";
import membersEs from "../../members/messages/es.json";
import { type SessionFixtureKey, sessionFixtures } from "../fixtures/sessions";

const messagesByLocale = {
  en: { ...uiEn, ...membersEn },
  es: { ...uiEs, ...membersEs },
} as const;

const customViewports = {
  mobile390: {
    name: "Mobile (390px)",
    styles: {
      width: "390px",
      height: "844px",
    },
  },
  tablet1024: {
    name: "Tablet / Small Desktop (1024px)",
    styles: {
      width: "1024px",
      height: "768px",
    },
  },
  desktop1440: {
    name: "Desktop (1440px)",
    styles: {
      width: "1440px",
      height: "900px",
    },
  },
};

function ThemeSync({ theme }: { theme: "light" | "dark" }) {
  useEffect(() => {
    const root = document.documentElement;

    root.classList.remove("light", "dark");
    root.classList.add(theme);
    root.setAttribute("data-theme", theme);
  }, [theme]);

  return null;
}

export const chromaticDefaultModes = {
  mobileEs: {
    viewport: "mobile390",
    theme: "light",
    locale: "es",
  },
  desktopEs: {
    viewport: "desktop1440",
    theme: "light",
    locale: "es",
  },
} as const;

export const chromaticOptInModes = {
  dark: {
    viewport: "desktop1440",
    theme: "dark",
    locale: "es",
  },
  en: {
    viewport: "desktop1440",
    theme: "light",
    locale: "en",
  },
  tablet1024: {
    viewport: "tablet1024",
    theme: "light",
    locale: "es",
  },
} as const;

const preview: Preview = {
  globalTypes: {
    locale: {
      description: "UI language",
      toolbar: {
        title: "Locale",
        icon: "globe",
        items: [
          { value: "es", title: "Español (es)" },
          { value: "en", title: "English (en)" },
        ],
        dynamicTitle: true,
      },
    },
    theme: {
      description: "Color theme",
      toolbar: {
        title: "Theme",
        icon: "paintbrush",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
    session: {
      description: "Signed-in user & church permissions fixture",
      toolbar: {
        title: "Session",
        icon: "user",
        items: [
          { value: "elder", title: "Elder (1 church)" },
          { value: "elderMultiChurch", title: "Elder (2 churches)" },
          { value: "smallGroupLeader", title: "Small Group Leader (1 church)" },
          {
            value: "assimilationLeader",
            title: "Assimilation Leader (1 church)",
          },
          { value: "admin", title: "Admin (2 churches)" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    locale: "es",
    theme: "light",
    session: "elder",
  },
  parameters: {
    viewport: {
      options: customViewports,
    },
    chromatic: {
      modes: chromaticDefaultModes,
    },
    a11y: {
      test: "todo",
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    nextjs: {
      appDirectory: true,
    },
  },
  decorators: [
    (Story, context) => {
      const locale = (context.globals.locale === "en" ? "en" : "es") as Locale;
      const theme = context.globals.theme === "dark" ? "dark" : "light";
      const sessionKey = (context.globals.session ??
        "elder") as SessionFixtureKey;
      const session = sessionFixtures[sessionKey] ?? sessionFixtures.elder;

      const queryClient = useMemo(
        () =>
          new QueryClient({
            defaultOptions: {
              queries: {
                retry: false,
                staleTime: Infinity,
              },
            },
          }),
        [],
      );

      return (
        <I18nProvider locale={locale}>
          <ThemeProvider
            attribute="class"
            defaultTheme={theme}
            enableSystem={false}
            forcedTheme={theme}
          >
            <ThemeSync theme={theme} />
            <NextIntlClientProvider
              locale={locale}
              messages={messagesByLocale[locale]}
              timeZone={session.churchTimeZone}
            >
              <QueryClientProvider client={queryClient}>
                <UserProvider
                  church={session.church}
                  churchTimeZone={session.churchTimeZone}
                  features={session.features}
                  memberId={session.memberId}
                  permissions={session.permissions}
                  platformRole={session.platformRole}
                  roles={session.roles}
                  user={session.user}
                >
                  <Story />
                </UserProvider>
              </QueryClientProvider>
            </NextIntlClientProvider>
          </ThemeProvider>
        </I18nProvider>
      );
    },
  ],
};

export default preview;
