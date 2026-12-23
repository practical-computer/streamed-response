import { defineConfig } from "rolldown";

export default defineConfig([
  {
    input: {
      "index": "src/index.js",
      "stream-target": "src/stream-target.js",
      "navigation-api-event-handler": "src/navigation-api-event-handler.js",
    }
  }
])
