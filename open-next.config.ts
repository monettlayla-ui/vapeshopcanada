import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// The catalogue never changes between deploys, so serve the prerendered pages from the
// static assets (read-only cache). No R2 bucket or KV is needed.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
