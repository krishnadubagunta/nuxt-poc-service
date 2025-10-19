import "@module-federation/enhanced/runtime";
import { createInstance, getInstance } from "@module-federation/enhanced/runtime";
import { defineNuxtPlugin } from "nuxt/app";

export default defineNuxtPlugin(() => {
  const federation = createInstance({
    name: "saviEmbedService",
    remotes: [
        {
            name: "saviReportApp",
            alias: "saviReportApp",
            entry: "https://dev.savi.org/savi-shared/saviReport.js",
        }
    ]
  });

  return {
    provide: {
      federation,
    }
  }
});