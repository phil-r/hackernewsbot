import type { KnipConfig } from "knip";

export default {
  entry: [
    "src/{index,cron}.ts!",
    "scripts/{build,deliveries,init-db,migrate-deliveries}.ts!",
    "scripts/dev.ts",
    ".husky/install.js",
  ],
  project: ["**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}!", "!tests/**!"],
  includeEntryExports: true,
  // Bun 1.5 provides lint as a built-in, not a package binary.
  ignoreBinaries: ["lint"],
} satisfies KnipConfig;
