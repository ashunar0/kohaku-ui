<script setup lang="ts">
/** 項目のまとまり。見出しと ul を組み立てるので、中には MenuItem を並べるだけでよい（@kohaku/react と同じ） */
import { useId } from "vue"

defineOptions({ inheritAttrs: false })
defineProps<{
  /** まとまりの見出し。一覧（ul）の名前にもなる。文字以外を入れるときは #label */
  label?: string
}>()
const id = useId()
</script>

<template>
  <div v-bind="$attrs" data-scope="sidebar" data-part="group">
    <h2 v-if="label || $slots.label" :id="id" data-scope="sidebar" data-part="group-label"><slot name="label">{{ label }}</slot></h2>
    <ul :aria-labelledby="label || $slots.label ? id : undefined" data-scope="sidebar" data-part="menu"><slot /></ul>
  </div>
</template>
