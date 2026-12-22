<script setup lang="ts">
/** メニュー全体（nav）。aria-label の既定は「メインメニュー」（@kohaku/react と同じ） */
defineOptions({ inheritAttrs: false })
withDefaults(defineProps<{
  /** 項目の高さ。既定は 32px、sm は 28px（チャンネルの一覧など、何十個も並ぶとき） */
  size?: "sm"
  ariaLabel?: string
}>(), { ariaLabel: "メインメニュー" })
</script>

<template>
  <!-- data-scope / data-part は $attrs より後ろ（docs/contract.md の 1 章） -->
  <nav :aria-label="ariaLabel" :data-size="size" v-bind="$attrs" data-scope="sidebar" data-part="content"><slot /></nav>
</template>
