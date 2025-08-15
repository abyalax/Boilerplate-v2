/* eslint-disable @typescript-eslint/no-unused-vars */
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    tsconfigPaths(),
    tailwindcss(),
    reactRouter(),
    {
      name: "ignore-devtools",
      configureServer(server) {
        server.middlewares.use("/.well-known", (_req, res, _next) => {
          res.statusCode = 404;
          res.end("Not Found");
        });
      },
    },
  ],
  resolve: {
    alias: {
      "~": path.resolve(__dirname, "src"),
    },
  },
});
