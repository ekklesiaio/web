import {
  ComputerDesktopIcon,
  MoonIcon,
  SunIcon,
} from "@heroicons/react/24/outline";

/** The account menu's Theme choices (the only theme control; it sets next-themes).
 *  Each `key` is also its label's key in the `ThemeOptions` namespace. */
export const THEME_OPTIONS = [
  { key: "light", icon: SunIcon },
  { key: "dark", icon: MoonIcon },
  { key: "system", icon: ComputerDesktopIcon },
] as const;
