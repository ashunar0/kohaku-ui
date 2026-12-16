<script setup lang="ts">
/**
 * nav > ol を組み立てる。aria-label の既定は「現在の位置」（@kohaku/react と同じ）。
 * 区切りは CSS が描くので、中には Breadcrumbs.Item を並べるだけでよい。
 */
defineOptions({ inheritAttrs: false })
withDefaults(defineProps<{ ariaLabel?: string }>(), { ariaLabel: "現在の位置" })
</script>

<template>
  <!-- data-scope / data-part は $attrs より後ろ（docs/contract.md の 1 章）。名前は契約の breadcrumb -->
  <nav :aria-label="ariaLabel" v-bind="$attrs" data-scope="breadcrumb" data-part="root"><ol data-scope="breadcrumb" data-part="list"><slot /></ol></nav>
</template>
