<script setup lang="ts">
/**
 * 項目名と値の並び（@kohaku/react と同じ）。中に DescriptionListItem（DescriptionList.Item）を並べる。
 * 項目名の列の幅は --kh-description-list-term-width（既定 8rem）。
 */
// data-scope / data-part を残すため、attrs は自分で先に渡す（docs/contract.md の 1 章）
defineOptions({ inheritAttrs: false })
</script>

<template>
  <dl v-bind="$attrs" data-scope="description-list" data-part="root"><slot /></dl>
</template>
