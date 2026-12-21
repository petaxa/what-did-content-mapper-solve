<script setup lang="ts">
import DeckSlide from "../components/DeckSlide.vue";
</script>

<template>
  <DeckSlide class="technical-conclusion-slide" section-label="まとめ" variant="center">
    <p class="technical-conclusion__lead">Content Mappers によって</p>
    <div class="technical-route technical-route--summary">
      <div class="technical-route__row">
        <span>01</span>
        <p>TypeScript を起点に型チェックができるようになった</p>
      </div>
      <div class="technical-route__row">
        <span>02</span>
        <p>独自言語での型チェックまでの経路が標準化された</p>
      </div>
    </div>
  </DeckSlide>
</template>
