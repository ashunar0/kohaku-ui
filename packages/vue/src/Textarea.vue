<script setup lang="ts">
/**
 * Field の外で使う複数行の入力欄（docs/contract.md の Textarea）。v-model が使える。
 * Field.Root の中では Ark の <Field.Textarea> を使うこと。
 */
import type { FieldSize } from "./types"

defineOptions({ inheritAttrs: false })
defineProps<{ size?: FieldSize }>()
const model = defineModel<string>()
</script>

<template>
  <textarea v-model="model" :data-size="size" v-bind="$attrs" data-scope="textarea" data-part="root" />
</template>
