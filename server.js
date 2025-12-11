import { createRequestHandler } from "@remix-run/express";
import express from "express";
import { installGlobals } from "@remix-run/node";

// Install Node.js globals for Remix
installGlobals();

const PORT = process.env.PORT || 54321;
const MODE = process.env.NODE_ENV || "production";

const app = express();

// notice that the result of `remix vite:build` is "just a module"
import * as build from "./build/server/index.js";

// Serve static files from the client build
app.use(express.static("build/client", { immutable: true, maxAge: "1y" }));

// and your app is "just a request handler"
app.all(
  "*",
  createRequestHandler({
    build,
    mode: MODE,
    getLoadContext() {
      // You can return additional context here if needed
      return {};
    },
  })
);

app.listen(PORT, () => {
  console.log(`App listening on http://localhost:${PORT} (${MODE} mode)`);
});
