import { defineConfig } from "rolldown";

export default defineConfig([
  {
    input: {
      "stream-target": "src/stream-target.js",
      "streamed-response": "src/streamed-response.js",
    }
  }
])
