<script lang="ts">
import type { FieldSize } from "./types"
import type { FieldSelectProps as ArkSelectProps } from "@ark-ui/vue"

export interface FieldSelectProps extends /* @vue-ignore */ Omit<ArkSelectProps, "size"> {
  /** 単独の Input と同じ高さ。数値は HTML の size 属性として渡す */
  size?: FieldSize | number | `${number}`
}
</script>

<script setup lang="ts">
/** 素の select。外側の select-control は、矢印を箱に描くデザインシステムのためのもの。v-model と属性は select に渡す */
import { Field } from "@ark-ui/vue"
import { computed, ref, useAttrs } from "vue"
import { useDescribedBy } from "./field-context"

defineOptions({ inheritAttrs: false })
const props = defineProps<FieldSelectProps>()
const sizeAttrs = computed((): Record<string, unknown> => (Number.isNaN(Number(props.size)) ? { "data-size": props.size } : { size: props.size }))
const attrs = useAttrs()
const describedBy = useDescribedBy(() => attrs["aria-describedby"])
// 箱で包んでも、親が付けた ref の $el は今までどおり select を指す
const select = ref<{ $el: HTMLSelectElement }>()
defineExpose({ get $el() { return select.value?.$el } })
</script>

<template>
  <div data-scope="field" data-part="select-control">
    <Field.Select ref="select" v-bind="{ ...sizeAttrs, ...$attrs }" :aria-describedby="describedBy"><slot /></Field.Select>
  </div>
</template>
