<script setup lang="ts">
/** 段階 1 つ。state で丸の形と色が変わる（@kohaku/react と同じ） */
defineOptions({ inheritAttrs: false })
withDefaults(defineProps<{
  /** 完了 / いま / 差し戻し / まだ */
  state?: "done" | "current" | "rejected" | "waiting"
}>(), { state: "waiting" })
</script>

<template>
  <li :data-state="state" :aria-current="state === 'current' ? 'step' : undefined" v-bind="$attrs" data-scope="timeline" data-part="item">
    <span aria-hidden="true" data-scope="timeline" data-part="indicator" />
    <div data-scope="timeline" data-part="body"><slot /></div>
  </li>
</template>
