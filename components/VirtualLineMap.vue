<script setup lang="ts">
import CodeExample from "./CodeExample.vue";
import { virtualLines } from "../examples/typecheck";

const sourceLines = [2, 5];
</script>

<template>
  <div class="technical-virtual-map">
    <CodeExample label="説明用の仮想 TS" :lines="virtualLines" />
    <div class="technical-virtual-map__arrows" aria-hidden="true">
      <span v-for="(line, index) in virtualLines" :key="index">→</span>
    </div>
    <div class="technical-virtual-map__source">
      <div class="technical-virtual-map__source-label">Counter.vue の行</div>
      <div class="technical-virtual-map__source-lines">
        <strong v-for="(line, index) in sourceLines" :key="index">{{ line }}行目</strong>
      </div>
    </div>
  </div>
</template>
