import type { StorybookConfig } from "@storybook/nextjs-vite";

import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const config: StorybookConfig = {
  stories: [
    "../../../packages/ui/**/*.stories.tsx",
    "../../*/app/**/*.stories.tsx",
    "../../*/components/**/*.stories.tsx",
    "../foundations/**/*.stories.tsx",
    "../proposals/**/*.stories.tsx",
  ],
  addons: [
    "@storybook/addon-a11y",
    "@storybook/addon-themes",
    "@storybook/addon-docs",
  ],
  framework: {
    name: "@storybook/nextjs-vite",
    options: {},
  },
  viteFinal: async (viteConfig) => {
    const membersRoot = path.resolve(__dirname, "../../members");
    const uiRoot = path.resolve(__dirname, "../../../packages/ui");
    const nextThemesShim = path.resolve(__dirname, "./next-themes-shim.tsx");

    return {
      ...viteConfig,
      resolve: {
        ...viteConfig.resolve,
        alias: {
          ...viteConfig.resolve?.alias,
          "@": membersRoot,
          "@ui": uiRoot,
          "next-themes": nextThemesShim,
        },
      },
    };
  },
};

export default config;
