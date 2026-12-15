import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readdirSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";

const publicDir = resolve("public");

const listAssets = (directory: string): string[] =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return listAssets(path);
    return [relative(publicDir, path).split(sep).join("/")];
  });

export default defineConfig({
  plugins: [react()],
  define: {
    __PUBLIC_ASSETS__: JSON.stringify(listAssets(resolve(publicDir, "assets"))),
  },
  build: {
    outDir: "dist",
  },
});
