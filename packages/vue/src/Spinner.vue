<script setup lang="ts">
/**
 * 読み込み中を示す。role="status" で、label を読み上げる。絵柄は CSS が描く（@kohaku/react と同じ）。
 * 隣に「読み込み中」などの文字があるときは、二重に読まれないよう aria-hidden="true" を渡す（docs/contract.md の Spinner）
 */
import type { Size } from "./types"
import VisuallyHidden from "./VisuallyHidden.vue"

// 契約の data-scope / data-part を残すため、attrs は自分で先に渡す（docs/contract.md の 1 章）。
// role は使う側が上書きできるよう、attrs より前に書く
defineOptions({ inheritAttrs: false })
withDefaults(defineProps<{ size?: Size; label?: string }>(), { label: "読み込み中" })
</script>

<template>
  <span role="status" v-bind="$attrs" :data-size="size" data-scope="spinner" data-part="root">
    <VisuallyHidden>{{ label }}</VisuallyHidden>
  </span>
</template>
