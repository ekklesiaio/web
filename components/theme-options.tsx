import { ComponentProps, FC } from "react";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";

/**
 * Heroicons' outline ComputerDesktopIcon is a single path, so filling it (a
 * selected state) also floods the chin and stand and swallows the screen's
 * bottom edge. Same outline, but with a screen-only fill layer underneath:
 * the rect inherits the svg's fill, the outline path never fills.
 */
const SystemIcon: FC<ComponentProps<"svg">> = (props) => (
  <svg
    aria-hidden
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    viewBox="0 0 24 24"
    {...props}
  >
    <rect
      fill="inherit"
      height="11.25"
      rx="2.25"
      stroke="none"
      width="18"
      x="3"
      y="3"
    />
    <path
      d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** The account menu's Theme choices (the only theme control; it sets next-themes).
 *  Each `key` is also its label's key in the `ThemeOptions` namespace. */
export const THEME_OPTIONS = [
  { key: "light", icon: SunIcon },
  { key: "dark", icon: MoonIcon },
  { key: "system", icon: SystemIcon },
] as const;
