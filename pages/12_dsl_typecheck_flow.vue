<script setup lang="ts">
import DeckSlide from "../components/DeckSlide.vue";
</script>

<template>
  <DeckSlide section-label="TS 6 まで · DSL 型チェック" variant="center">
    <div class="technical-route technical-route--summary">
      <div class="technical-route__row">
        <span>01</span>
        <p>仮想 TS と位置対応を用意する</p>
      </div>
      <div class="technical-route__row">
        <span>02</span>
        <p>TypeScript が仮想 TS を型チェックする</p>
      </div>
      <div class="technical-route__row">
        <span>03</span>
        <p>診断を元の DSL の位置に戻す</p>
      </div>
    </div>
  </DeckSlide>
</template>
