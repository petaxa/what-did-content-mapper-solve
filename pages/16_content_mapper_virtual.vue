<script setup lang="ts">
import CodeExample from "../components/CodeExample.vue";
import DeckSlide from "../components/DeckSlide.vue";
import { virtualLines, vueLines } from "../examples/typecheck";
</script>

<template>
  <DeckSlide
    class="technical-content-mapper-step"
    section-label="Content Mapper · 2/6"
    title="TypeScript が mapper に変換を依頼する"
    variant="default"
  >
    <div class="technical-code-pair">
      <CodeExample label="Counter.vue" :lines="vueLines" />
      <span class="technical-code-pair__arrow" aria-hidden="true">→</span>
      <CodeExample label="mapper が返す仮想 TS" :lines="virtualLines" />
    </div>
    <p class="technical-takeaway">Counter.vue が対象になると、TypeScript が変換を要求する</p>
  </DeckSlide>
</template>
