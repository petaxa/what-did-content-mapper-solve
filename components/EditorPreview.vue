<script setup lang="ts">
import { sourceLocation } from "../examples/typecheck";
import diagnostic from "../generated/diagnostic.json";

const sourcePrefix = "  {{ count.";
const sourceSuffix = "() }}";
</script>

<template>
  <div class="technical-editor">
    <div class="technical-editor__chrome">
      <span class="technical-editor__tab">Counter.vue</span>
    </div>
    <div class="technical-editor__code">
      <div><span>1</span><code>&lt;script setup lang="ts"&gt;</code></div>
      <div><span>2</span><code>const count = 1</code></div>
      <div><span>3</span><code>&lt;/script&gt;</code></div>
      <div><span>4</span><code>&lt;template&gt;</code></div>
      <div class="technical-editor__active">
        <span>5</span><code>{{ sourcePrefix }}<mark>toUpperCase</mark>{{ sourceSuffix }}</code>
      </div>
      <div><span>6</span><code>&lt;/template&gt;</code></div>
    </div>
    <div class="technical-diagnostic" role="note">
      <p class="technical-diagnostic__message">{{ diagnostic.diagnosticMessage }}</p>
      <div class="technical-diagnostic__location">
        <span>位置情報</span>
        <strong>{{ sourceLocation }}</strong>
      </div>
    </div>
  </div>
</template>
