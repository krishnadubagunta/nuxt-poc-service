import "@module-federation/enhanced/runtime";
import { getInstance, createInstance } from "@module-federation/enhanced/runtime";
import { defineNuxtPlugin } from "nuxt/app";

export default defineNuxtPlugin(() => {
  const federation = createInstance({
    name: "saviEmbedService",
    remotes: [
        {
            name: "saviReportApp",
            entry: "https://dev.savi.org/savi-shared/saviReport.js",
            alias: "saviReportApp",
        }
    ]
  });

  return {
    provide: {
      federation,
    }
  }
});