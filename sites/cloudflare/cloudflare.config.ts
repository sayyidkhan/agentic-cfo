import { bindings, defineConfig } from "cf/config";
export default defineConfig({
  worker: {
    name: "acorra",
    entrypoint: "./worker.mjs",
    compatibilityDate: "2026-11-28",
    workersDev: true,
    assets: { htmlHandling: "none", notFoundHandling: "none", runWorkerFirst: ["/", "/dashboard", "/cfo", "/account", "/settings", "/api/*", "/signin-with-chatgpt", "/signout-with-chatgpt", "/callback"] },
    env: { ASSETS: bindings.assets() },
  },
});
