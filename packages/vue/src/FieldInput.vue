<script lang="ts">
import type { FieldSize } from "./types"
import type { FieldInputProps as ArkInputProps } from "@ark-ui/vue"

export interface FieldInputProps extends /* @vue-ignore */ Omit<ArkInputProps, "size"> {
  /** 単独の Input と同じ高さ。数値は HTML の size 属性として渡す */
  size?: FieldSize | number | `${number}`
  /** 数字だけが入る欄（金額・数量）。単独の Input の numeric と同じ */
  numeric?: boolean
}
</script>

<script setup lang="ts">
/** Field の中の入力欄。v-model と属性は Ark の Field.Input にそのまま流れる */
import { Field } from "@ark-ui/vue"
import { computed, useAttrs } from "vue"
import { useDescribedBy } from "./field-context"

defineOptions({ inheritAttrs: false })
const props = defineProps<FieldInputProps>()
const sizeAttrs = computed((): Record<string, unknown> => (Number.isNaN(Number(props.size)) ? { "data-size": props.size } : { size: props.size }))
const attrs = useAttrs()
const describedBy = useDescribedBy(() => attrs["aria-describedby"])
</script>

<template>
  <Field.Input
    :data-numeric="numeric ? '' : undefined"
    :inputmode="numeric ? 'numeric' : undefined"
    v-bind="{ ...sizeAttrs, ...$attrs }"
    :aria-describedby="describedBy"
  ><slot /></Field.Input>
</template>
