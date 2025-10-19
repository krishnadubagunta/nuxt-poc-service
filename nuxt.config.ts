import { rspackConfig } from "./rspack.config"; 
import { defineNuxtConfig } from "nuxt/config";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  builder: "rspack",
  devServer: {
    cors: {
      origin: "*",
    }
  },
  plugins: [
    "~/plugins/federation.client",
    "~/plugins/federation.server",
  ],
  hooks: {
    "rspack:config": (config) => {
      config.push(rspackConfig as any);
    },
  },
});
