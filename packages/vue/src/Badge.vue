<script setup lang="ts">
import type { Emphasis, Size, Tone } from "./types"

defineProps<{
  tone?: Tone
  emphasis?: Emphasis
  size?: Size
}>()
</script>

<template>
  <span data-scope="badge" data-part="root" :data-tone="tone" :data-emphasis="emphasis" :data-size="size"><slot /></span>
</template>
