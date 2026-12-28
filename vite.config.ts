
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  nitro: {
    compatibilityDate: "2026-12-28",
  },
  tanstackStart: {
    server: { entry: "server" },
  },
});
