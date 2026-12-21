<script setup lang="ts">
import DeckSlide from "../components/DeckSlide.vue";
import VirtualEditorPreview from "../components/VirtualEditorPreview.vue";
</script>

<template>
  <DeckSlide
    class="technical-content-mapper-step"
    section-label="Content Mapper · 4/5"
    title="TypeScript が診断を元の位置に戻す"
    variant="default"
  >
    <VirtualEditorPreview mapped />
    <p class="technical-takeaway">診断文は変えず、位置情報だけを対応表で書き換える</p>
  </DeckSlide>
</template>
