import type { StorybookConfig } from "@storybook/nextjs-vite";

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const webRoot = path.resolve(__dirname, "../../..");

const USE_SERVER_RE =
  /^(?:\s*(?:\/\/[^\n]*|\/\*[\s\S]*?\*\/)\s*)*["']use server["']\s*;?/;

function stubServerActionsPlugin() {
  return {
    name: "ekklesiaio-stub-server-actions",
    enforce: "pre" as const,
    load(id: string) {
      const filePath = id.split("?")[0];

      if (
        !filePath.startsWith(webRoot) ||
        filePath.includes("node_modules") ||
        (!filePath.endsWith(".ts") && !filePath.endsWith(".tsx"))
      ) {
        return null;
      }

      let source: string;

      try {
        source = fs.readFileSync(filePath, "utf8");
      } catch {
        return null;
      }

      if (!USE_SERVER_RE.test(source)) return null;

      const names = new Set<string>();

      for (const match of source.matchAll(
        /export\s+(?:async\s+)?function\s+([A-Za-z_$][\w$]*)/g,
      )) {
        names.add(match[1]);
      }

      for (const match of source.matchAll(
        /export\s+const\s+([A-Za-z_$][\w$]*)\s*=/g,
      )) {
        names.add(match[1]);
      }

      const lines = [
        "// Stubbed server actions for Storybook (no network / no server-only imports).",
      ];

      for (const name of names) {
        lines.push(`export async function ${name}() { return { ok: true }; }`);
      }

      if (/export\s+default\b/.test(source)) {
        lines.push("export default async function () { return { ok: true }; }");
      }

      return {
        code: lines.join("\n"),
        map: null,
      };
    },
  };
}

const config: StorybookConfig = {
  stories: [
    "../../../packages/ui/**/*.stories.tsx",
    "../../*/app/**/*.stories.tsx",
    "../../*/components/**/*.stories.tsx",
    "../foundations/**/*.stories.tsx",
    "../proposals/**/*.stories.tsx",
  ],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs"],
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
      plugins: [stubServerActionsPlugin(), ...(viteConfig.plugins ?? [])],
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
