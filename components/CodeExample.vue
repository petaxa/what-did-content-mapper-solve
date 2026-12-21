<script setup lang="ts">
defineProps<{
  label: string;
  lines: readonly string[];
  activeLine?: number;
}>();
</script>

<template>
  <div class="technical-code">
    <div class="technical-code__label">{{ label }}</div>
    <pre><code><span
      v-for="(line, index) in lines"
      :key="index"
      class="technical-code__line"
      :class="{ 'technical-code__line--active': activeLine === index + 1 }"
    ><span class="technical-code__number">{{ String(index + 1).padStart(2, '0') }}</span><span>{{ line || ' ' }}</span></span></code></pre>
  </div>
</template>
