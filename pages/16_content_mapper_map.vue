<script setup lang="ts">
import DeckSlide from "../components/DeckSlide.vue";
import VirtualLineMap from "../components/VirtualLineMap.vue";
</script>

<template>
  <DeckSlide
    class="technical-map-slide technical-content-mapper-step"
    section-label="Content Mapper · 2/5"
    title="mapper が仮想 TS と位置対応を返す"
    variant="default"
  >
    <VirtualLineMap />
    <p class="technical-takeaway">仮想 TS と位置対応は、同じ応答で TypeScript に返る</p>
  </DeckSlide>
</template>
