<script lang="ts">
import type { FieldSize } from "./types"
import type { FieldTextareaProps as ArkTextareaProps } from "@ark-ui/vue"

export interface FieldTextareaProps extends /* @vue-ignore */ Omit<ArkTextareaProps, "size"> {
  /** 単独の Textarea と同じ文字の大きさと余白 */
  size?: FieldSize
}
</script>

<script setup lang="ts">
/** Field の中の複数行の入力欄。v-model と属性は Ark の Field.Textarea にそのまま流れる */
import { Field } from "@ark-ui/vue"
import { useAttrs } from "vue"
import { useDescribedBy } from "./field-context"

defineOptions({ inheritAttrs: false })
defineProps<FieldTextareaProps>()
const attrs = useAttrs()
const describedBy = useDescribedBy(() => attrs["aria-describedby"])
</script>

<template>
  <Field.Textarea :data-size="size" v-bind="$attrs" :aria-describedby="describedBy"><slot /></Field.Textarea>
</template>
