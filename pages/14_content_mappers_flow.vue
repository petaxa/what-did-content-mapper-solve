<script setup lang="ts">
import DeckSlide from "../components/DeckSlide.vue";
</script>

<template>
  <DeckSlide
    class="technical-flow-change"
    section-label="TS 7.1 · Content Mappers"
    variant="center"
  >
    <div class="technical-route">
      <div class="technical-route__row">
        <span>01</span>
        <div class="technical-flow-change__swap">
          <p v-click.hide.fade-in="1">仮想 TS と位置対応を用意する</p>
          <p v-click.fade-in="1" class="technical-flow-change__new">
            TypeScript が mapper に仮想 TS と位置対応を求める
          </p>
        </div>
      </div>
      <div class="technical-route__row">
        <span>02</span>
        <p>TypeScript が仮想 TS を型チェックする</p>
      </div>
      <div class="technical-route__row">
        <span>03</span>
        <div class="technical-flow-change__swap">
          <p v-click.hide.fade-in="1">診断を元の DSL の位置に戻す</p>
          <p v-click.fade-in="1" class="technical-flow-change__new">
            TypeScript が位置対応で診断を DSL の位置に戻す
          </p>
        </div>
      </div>
    </div>
  </DeckSlide>
</template>
