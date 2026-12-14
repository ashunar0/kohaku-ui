<script setup lang="ts">
/**
 * docs/contract.md の Stack。縦に積む・横に並べる箱（@kohaku/react と同じ）。
 * 既定は契約が決める: 縦 / 折り返さない / gap は md / align は stretch（縦）・center（横）
 */
import type { Gap } from "./types"

// Ark の部品に as-child で渡されても契約の data-scope / data-part を残すため、attrs は自分で先に渡す（docs/contract.md の 1 章）
defineOptions({ inheritAttrs: false })

defineProps<{
  /** row で横に並べる */
  direction?: "row"
  gap?: Gap
  /** 交差軸の揃え（縦なら横、横なら縦） */
  align?: "start" | "center" | "end" | "stretch" | "baseline"
  /** 主軸の揃え */
  justify?: "start" | "center" | "end" | "between"
  /** 幅が足りないとき折り返す */
  wrap?: boolean
}>()
</script>

<template>
  <div
    v-bind="$attrs"
    :data-direction="direction"
    :data-gap="gap"
    :data-align="align"
    :data-justify="justify"
    :data-wrap="wrap ? '' : undefined"
    data-scope="stack"
    data-part="root"
  ><slot /></div>
</template>
