<script setup lang="ts">
/** 入力欄 1 つの組。id と状態は Ark が配る。エラー文も入力欄の説明として読まれるようにする */
import { Field, useField, type UseFieldProps } from "@ark-ui/vue"
import { computed } from "vue"
import { linkErrorText } from "./field-context"

// 真偽の既定は undefined。Vue は未指定を false にするが、Ark は未指定と false を分ける
const props = withDefaults(defineProps<{
  id?: string
  ids?: UseFieldProps["ids"]
  disabled?: boolean
  invalid?: boolean
  readOnly?: boolean
  required?: boolean
  target?: string
  asChild?: boolean
}>(), { disabled: undefined, invalid: undefined, readOnly: undefined, required: undefined })
const field = useField(props)
const linked = computed(() => linkErrorText(field.value))
</script>

<template>
  <!-- RootProvider は rootRef を付けない。付けないと、補足文とエラー文があるかを Ark が調べられない -->
  <Field.RootProvider :ref="field.refs.rootRef" :value="linked" :as-child="asChild"><slot /></Field.RootProvider>
</template>
