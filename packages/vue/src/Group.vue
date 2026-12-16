<script setup lang="ts">
/** コントロールを横に並べる（docs/contract.md の Group）。サイズの一括指定と連結を担う */
import type { FieldSize } from "./types"

// Ark の部品に as-child で渡されても契約の data-scope / data-part を残すため、attrs は自分で先に渡す（docs/contract.md の 1 章）
defineOptions({ inheritAttrs: false })
defineProps<{
  size?: FieldSize
  /** 隙間なく連結する（検索欄 + 実行ボタンなど） */
  attached?: boolean
}>()
</script>

<template>
  <div :data-size="size" :data-attached="attached ? '' : undefined" v-bind="$attrs" data-scope="group" data-part="root"><slot /></div>
</template>
