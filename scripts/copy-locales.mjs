import { cpSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export function copyLocalesPlugin() {
  return {
    name: "copy-webextension-locales",
    closeBundle() {
      const srcLocales = resolve(rootDir, "_locales");
      const outLocales = resolve(rootDir, "dist", "_locales");
      if (existsSync(srcLocales)) {
        cpSync(srcLocales, outLocales, { recursive: true });
      }
    },
  };
}
