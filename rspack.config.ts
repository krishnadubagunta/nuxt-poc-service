import { clientModuleFederationConfig, serverFederationConfig } from "./modulefederation.config";
import { Compiler, type Configuration } from "@rspack/core";
import { ModuleFederationPlugin } from "@module-federation/rspack/plugin";

export const rspackConfig: Configuration = {
  output: {
    uniqueName: "saviEmbedService",
    publicPath: "auto",
  },
  module: {
    rules: [
      {
        test: /\.css$/,
        type: "asset/source", // or "ignore"
      },
    ],
  },
  externalsPresets: { node: true },
  plugins: [
    {
      apply(compiler: Compiler) {
        const isServer = compiler.options.target === "node";
        if (isServer) {
          compiler.options.plugins.push(new ModuleFederationPlugin(serverFederationConfig));
        } else {
          compiler.options.plugins.push(new ModuleFederationPlugin(clientModuleFederationConfig));
        }
      }
    }
  ],
};
