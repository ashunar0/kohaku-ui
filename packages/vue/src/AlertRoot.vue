<script setup lang="ts">
/**
 * role は付けない。あとから表示する Alert には、使う側が role="alert" などを渡す（docs/contract.md の Alert）
 */
import type { Emphasis, Tone } from "./types"

// 契約の data-scope / data-part を残すため、attrs は自分で先に渡す（docs/contract.md の 1 章）
defineOptions({ inheritAttrs: false })

defineProps<{
  tone?: Tone
  /** surface で地を塗る。主張が強いので 1 画面に 1 枚まで */
  emphasis?: Emphasis
}>()
</script>

<template>
  <div
    v-bind="$attrs"
    :data-tone="tone"
    :data-emphasis="emphasis"
    data-scope="alert"
    data-part="root"
  ><slot /></div>
</template>
