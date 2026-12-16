<script setup lang="ts">
/** 画面には出さず、読み上げにだけ出す（@kohaku/react と同じ） */
// 契約の data-scope / data-part を残すため、attrs は自分で先に渡す（docs/contract.md の 1 章）
defineOptions({ inheritAttrs: false })
</script>

<template>
  <span v-bind="$attrs" data-scope="visually-hidden" data-part="root"><slot /></span>
</template>
