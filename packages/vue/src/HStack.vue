<script setup lang="ts">
/** Stack の別名（横）。向きだけを決め、ほかの既定は Stack と同じ（gap は md、折り返さない）。props は Stack に流れる */
import Stack from "./Stack.vue"
</script>

<template>
  <Stack direction="row"><slot /></Stack>
</template>
