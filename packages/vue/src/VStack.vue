<script setup lang="ts">
/** Stack の別名（縦）。向きだけを決め、ほかの既定は Stack と同じ。props は Stack に流れる（@kohaku/react と同じ） */
import Stack from "./Stack.vue"
</script>

<template>
  <Stack><slot /></Stack>
</template>
