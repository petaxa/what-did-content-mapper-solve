<script setup lang="ts">
import DeckSlide from "../components/DeckSlide.vue";
</script>

<template>
  <DeckSlide
    class="technical-conclusion-slide"
    section-label="まとめ"
    title="TypeScript が DSL を取り込む"
    variant="center"
  >
    <div class="technical-conclusion">
      <div>
        <h2>DSL 側</h2>
        <p>仮想 TS を作り、<br />位置対応を返す</p>
      </div>
      <div>
        <h2>TypeScript 側</h2>
        <p>mapper を呼び、型を判定する<br />診断を元の位置へ返す</p>
      </div>
    </div>
    <p class="technical-footnote">CLI とエディタで、同じ接続点を使う</p>
  </DeckSlide>
</template>
