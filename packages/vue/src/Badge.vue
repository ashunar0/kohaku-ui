<script setup lang="ts">
import type { Emphasis, Size, Tone } from "./types"

// Ark の部品に as-child で渡されても契約の data-scope / data-part を残すため、attrs は自分で先に渡す（docs/contract.md の 1 章）
defineOptions({ inheritAttrs: false })

defineProps<{
  tone?: Tone
  emphasis?: Emphasis
  size?: Size
}>()
</script>

<template>
  <span v-bind="$attrs" :data-tone="tone" :data-emphasis="emphasis" :data-size="size" data-scope="badge" data-part="root"><slot /></span>
</template>
