import { createRequire } from "module";
import { init, loadRemote } from "@module-federation/runtime"; // runtime now supports loadRemote()

// Initialize the runtime
init({
  name: "embed_service",
  remotes: [
    {
      name: "saviReportApp",
      type: "script",
      entry: "https://dev.savi.org/savi-shared/saviReport.js",
    },
  ],
});

export { loadRemote };
