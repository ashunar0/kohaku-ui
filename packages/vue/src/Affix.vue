<script setup lang="ts">
/**
 * 入力欄の外に添える単位や文字（歳・年・円）。Group の中で入力欄の隣に置く。
 * 読み上げには出さないので、入力欄の意味はラベルか aria-label で持たせる（docs/contract.md の Affix）。
 */
// Ark の部品に as-child で渡されても契約の data-scope / data-part を残すため、attrs は自分で先に渡す（docs/contract.md の 1 章）
defineOptions({ inheritAttrs: false })
</script>

<template>
  <span aria-hidden="true" v-bind="$attrs" data-scope="affix" data-part="root"><slot /></span>
</template>
