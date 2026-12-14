<script setup lang="ts">
// Ark の部品に as-child で渡されても契約の data-scope / data-part を残すため、attrs は自分で先に渡す（docs/contract.md の 1 章）
defineOptions({ inheritAttrs: false })
/** 操作の行（docs/contract.md の Actions）。既定は右寄せ */
defineProps<{ align?: "start" | "end" | "between" }>()
</script>

<template>
  <div v-bind="$attrs" :data-align="align === 'end' ? undefined : align" data-scope="actions" data-part="root"><slot /></div>
</template>
