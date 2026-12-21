import { defineConfig } from "vite-plus";

export default defineConfig({
  run: {
    tasks: {
      diagnostic: {
        command: "node scripts/generate-diagnostic.mjs",
        cache: false,
      },
      specs: {
        command: "vp dev --config specs-review/vite.config.ts",
        cache: false,
      },
      dev: {
        command: "slidev",
        cache: false,
        dependsOn: ["diagnostic"],
      },
      build: {
        command: "slidev build",
        dependsOn: ["diagnostic"],
      },
      export: {
        command: "slidev export",
        cache: false,
        dependsOn: ["diagnostic"],
      },
    },
  },
  staged: {
    "*": "vp check --fix",
  },
  fmt: {},
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
});
