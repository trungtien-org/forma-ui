import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const base = process.env.VITE_BASE_PATH || "/";

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@trungtien-org/forma-ui/icons": path.resolve(__dirname, "../../packages/ui/src/icons/index.ts"),
      "@trungtien-org/forma-ui": path.resolve(__dirname, "../../packages/ui/src/index.ts"),
      "forma-ui/icons": path.resolve(__dirname, "../../packages/ui/src/icons/index.ts"),
      "forma-ui": path.resolve(__dirname, "../../packages/ui/src/index.ts"),
    },
  },
  server: {
    port: 5174,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/react-dom") || id.includes("node_modules/react/")) {
            return "react-vendor";
          }
          if (id.includes("node_modules/@base-ui")) {
            return "base-ui";
          }
          if (id.includes("/packages/ui/src/icons/")) {
            return "forma-icons";
          }
          if (id.includes("/packages/ui/src/blocks/template-")) {
            return "forma-templates";
          }
          if (id.includes("/packages/ui/src/blocks/")) {
            return "forma-blocks";
          }
          if (id.includes("/packages/ui/src/components/")) {
            return "forma-components";
          }
          if (id.includes("/packages/ui/src/")) {
            return "forma-core";
          }
          return undefined;
        },
      },
    },
  },
});
