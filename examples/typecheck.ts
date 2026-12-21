export const vueLines = [
  '<script setup lang="ts">',
  "const count = 1",
  "</script>",
  "<template>",
  "  {{ count.toUpperCase() }}",
  "</template>",
];

export const svelteLines = [
  '<script lang="ts">',
  "  const count = 1",
  "</script>",
  "",
  "<p>{count.toUpperCase()}</p>",
];

// 発表の説明用に簡略化した仮想コード。実際の Vue / Svelte の生成物ではない。
export const virtualLines = ["const count = 1", "count.toUpperCase()"];

const method = "toUpperCase";
const virtualLineIndex = virtualLines.findIndex((line) => line.includes(method));
const sourceLineIndex = vueLines.findIndex((line) => line.includes(method));

export const virtualLocation = `virtual.ts:${virtualLineIndex + 1}:${virtualLines[virtualLineIndex].indexOf(method) + 1}`;
export const sourceLocation = `Counter.vue:${sourceLineIndex + 1}:${vueLines[sourceLineIndex].indexOf(method) + 1}`;
