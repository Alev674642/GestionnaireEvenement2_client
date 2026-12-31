import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      // the default (CommonJS) entry resolves to an object instead of the component
      { find: /^react-datepicker$/, replacement: "react-datepicker/dist/es/index.js" },
    ],
  },
  server: { port: 3000 },
  build: { outDir: "build" },
  test: {
    environment: "jsdom",
    setupFiles: "./src/setupTests.ts",
    server: { deps: { inline: ["react-datepicker"] } },
  },
});
