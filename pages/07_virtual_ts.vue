<script setup lang="ts">
import CodeExample from "../components/CodeExample.vue";
import DeckSlide from "../components/DeckSlide.vue";
import { virtualLines, vueLines } from "../examples/typecheck";
</script>

<template>
  <DeckSlide section-label="DSL 型チェック · 1/5" title="仮想 TS を作る" variant="default">
    <div class="technical-code-pair">
      <CodeExample label="Counter.vue" :lines="vueLines" />
      <span class="technical-code-pair__arrow" aria-hidden="true">→</span>
      <CodeExample label="説明用の仮想 TS" :lines="virtualLines" />
    </div>
  </DeckSlide>
</template>
