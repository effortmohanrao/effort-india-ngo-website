// Cloudflare Workers build settings (OpenNext adapter).
// Pages use `revalidate = 60`: the rendered pages are cached in R2 and refreshed in the background.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import memoryQueue from "@opennextjs/cloudflare/overrides/queue/memory-queue";

const config = defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
  queue: memoryQueue,
});

// webpack instead of Turbopack: Turbopack's output needs symlinks, which Windows blocks without Developer Mode.
config.buildCommand = "npx next build --webpack";

export default config;
