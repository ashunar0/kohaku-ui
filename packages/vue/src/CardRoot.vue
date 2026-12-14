<script setup lang="ts">
import type { Emphasis, Size } from "./types"

defineProps<{
  emphasis?: Emphasis
  size?: Size
  /** 地から浮かせる。並べて置くカードは flat のままにする */
  elevated?: boolean
  /** header / footer の境界に線を引く。既定は余白だけで区切る */
  divided?: boolean
}>()
</script>

<template>
  <div
    data-scope="card"
    data-part="root"
    :data-emphasis="emphasis"
    :data-size="size"
    :data-elevated="elevated ? '' : undefined"
    :data-divided="divided ? '' : undefined"
  ><slot /></div>
</template>
