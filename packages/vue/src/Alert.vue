<script setup lang="ts">
/**
 * title / 本文（default slot）/ icon を渡す簡易形。
 * 細かく組みたいときは Alert.Root と part を直接使う。
 */
import { computed, useSlots } from "vue"
import AlertRoot from "./AlertRoot.vue"
import type { Emphasis, Tone } from "./types"

const props = defineProps<{
  tone?: Tone
  /** surface で地を塗る。主張が強いので 1 画面に 1 枚まで */
  emphasis?: Emphasis
  title?: string
}>()
const slots = useSlots()
// tone に既定の絵柄があるので、icon を渡さなくても空の箱を置く。neutral は絵柄を持たない
const hasGlyph = computed(() => props.tone !== undefined && props.tone !== "neutral")
</script>

<template>
  <AlertRoot :tone="tone" :emphasis="emphasis">
    <span v-if="slots.icon" data-scope="alert" data-part="icon"><slot name="icon" /></span>
    <span v-else-if="hasGlyph" data-scope="alert" data-part="icon" />
    <div v-if="title || slots.title" data-scope="alert" data-part="title"><slot name="title">{{ title }}</slot></div>
    <div v-if="slots.default" data-scope="alert" data-part="description"><slot /></div>
  </AlertRoot>
</template>
