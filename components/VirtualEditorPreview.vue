<script setup lang="ts">
import diagnostic from "../generated/diagnostic.json";

defineProps<{ mapped?: boolean }>();
</script>

<template>
  <div class="technical-editor technical-editor--virtual">
    <div class="technical-editor__chrome">
      <span class="technical-editor__tab">virtual.ts</span>
    </div>
    <div
      class="technical-editor__generated"
      v-html="mapped ? diagnostic.mappedHtml : diagnostic.originalHtml"
    />
  </div>
</template>
