<script setup lang="ts">
/**
 * 横にはみ出したときにスクロールする div で <table> を包む。属性は <table> に渡す（@kohaku/react と同じ）。
 * 包む div を自分で持ちたいとき（仮想スクロールなど）は、data-scope="table" と data-part（root / table）を自分で書く
 */
defineOptions({ inheritAttrs: false })
</script>

<template>
  <div data-scope="table" data-part="root"><table v-bind="$attrs" data-scope="table" data-part="table"><slot /></table></div>
</template>
