import { defineConfig } from "rolldown";

export default defineConfig([
  {
    input: {
      "index": "src/index.js",
      "stream-target": "src/stream-target.js",
      "streamed-response": "src/streamed-response.js",
    }
  }
])
