import { createModuleFederationConfig } from "@module-federation/enhanced/rspack";

export const clientModuleFederationConfig = createModuleFederationConfig({
  name: "saviEmbedService",
  filename: "remoteEntry.js",
  getPublicPath: "function() { return '/'; }",
  remotes: {
    saviReportApp: "saviReportApp@https://dev.savi.org/savi-shared/saviReport.js",
  },
  runtimePlugins: ["@module-federation/enhanced/runtime"],
  experiments: {
    optimization: {
      target: 'web'
    }
  },
});

export const serverFederationConfig = createModuleFederationConfig({
  ...clientModuleFederationConfig,
  library: {
    type: "commonjs-module",
  },
  runtimePlugins: ["@module-federation/enhanced/runtime"],
  experiments: {
    optimization: {
      target: 'node'
    }
  },
});
