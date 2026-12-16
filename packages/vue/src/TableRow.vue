<script setup lang="ts">
// data-scope / data-part を残すため、attrs は自分で先に渡す（docs/contract.md の 1 章）
defineOptions({ inheritAttrs: false })
defineProps<{
  /** 選択中の行。見た目だけなので、選択中であることは行の中のチェックボックスなどで伝える */
  selected?: boolean
  /** 該当なしの行。中の Cell は 1 つだけにし、colspan で全列をまたぐ */
  empty?: boolean
}>()
</script>

<template>
  <tr :data-selected="selected ? '' : undefined" :data-empty="empty ? '' : undefined" v-bind="$attrs" data-scope="table" data-part="row"><slot /></tr>
</template>
