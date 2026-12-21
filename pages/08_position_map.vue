<script setup lang="ts">
import DeckSlide from "../components/DeckSlide.vue";
import VirtualLineMap from "../components/VirtualLineMap.vue";
</script>

<template>
  <DeckSlide
    class="technical-map-slide"
    section-label="DSL 型チェック · 2/5"
    title="位置の対応表を作る"
    variant="default"
  >
    <VirtualLineMap />
  </DeckSlide>
</template>
