import type { ReactNode } from "react";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export interface ThemeProviderProps {
  children?: ReactNode;
  attribute?: string;
  defaultTheme?: string;
  forcedTheme?: string;
  enableSystem?: boolean;
  themes?: string[];
  storageKey?: string;
  disableTransitionOnChange?: boolean;
}

interface ThemeContextValue {
  theme: string | undefined;
  setTheme: (theme: string) => void;
  resolvedTheme: string | undefined;
  themes: string[];
  systemTheme: "light" | "dark" | undefined;
  forcedTheme: string | undefined;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  setTheme: () => {},
  resolvedTheme: "light",
  themes: ["light", "dark"],
  systemTheme: "light",
  forcedTheme: undefined,
});

export function ThemeProvider({
  children,
  defaultTheme = "light",
  forcedTheme,
  themes = ["light", "dark"],
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<string>(defaultTheme);
  const activeTheme = forcedTheme ?? theme;

  useEffect(() => {
    const root = document.documentElement;
    const resolved = activeTheme === "dark" ? "dark" : "light";

    root.classList.remove("light", "dark");
    root.classList.add(resolved);
    root.setAttribute("data-theme", resolved);
  }, [activeTheme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme: activeTheme,
      setTheme,
      resolvedTheme: activeTheme === "dark" ? "dark" : "light",
      themes,
      systemTheme: "light",
      forcedTheme,
    }),
    [activeTheme, forcedTheme, themes],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
