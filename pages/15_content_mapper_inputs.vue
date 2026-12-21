<script setup lang="ts">
import DeckSlide from "../components/DeckSlide.vue";
</script>

<template>
  <DeckSlide
    section-label="Content Mapper · 1/6"
    title="TypeScript に mapper を渡す"
    variant="default"
  >
    <div class="technical-route">
      <div class="technical-route__row">
        <span>01</span>
        <p>対象のファイルの拡張子</p>
      </div>
      <div class="technical-route__row">
        <span>02</span>
        <p>DSL を仮想 TS に変換するもの</p>
      </div>
      <div class="technical-route__row">
        <span>03</span>
        <p>仮想 TS と DSL の位置対応を渡すもの</p>
      </div>
    </div>
  </DeckSlide>
</template>
