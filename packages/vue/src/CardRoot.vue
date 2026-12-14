<script setup lang="ts">
import type { Emphasis, Size } from "./types"

// Ark の部品に as-child で渡されても契約の data-scope / data-part を残すため、attrs は自分で先に渡す（docs/contract.md の 1 章）
defineOptions({ inheritAttrs: false })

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
    v-bind="$attrs"
    :data-emphasis="emphasis"
    :data-size="size"
    :data-elevated="elevated ? '' : undefined"
    :data-divided="divided ? '' : undefined"
    data-scope="card"
    data-part="root"
  ><slot /></div>
</template>
