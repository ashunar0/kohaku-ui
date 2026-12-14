<script setup lang="ts">
/** docs/contract.md の軸。kohaku が見た目を用意している値は badge.css の先頭に書いてある */
defineProps<{
  tone?: "neutral" | "accent" | "success" | "danger" | "warning" | "info"
  emphasis?: "solid" | "subtle" | "outline" | "surface" | "plain"
}>()
</script>

<template>
  <span data-scope="badge" data-part="root" :data-tone="tone" :data-emphasis="emphasis"><slot /></span>
</template>
