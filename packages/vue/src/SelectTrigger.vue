<script setup lang="ts">
/**
 * Control を内側に隠す。props は Ark の Trigger に流れる。
 * Field の補足文とエラー文は、操作するボタンの説明にする（Ark は送信用の隠れた select にだけ付ける）
 */
import { Select } from "@ark-ui/vue"
import { useAttrs } from "vue"
import { useDescribedBy } from "./field-context"
import type { FieldSize } from "./types"

defineOptions({ inheritAttrs: false })
defineProps<{
  /** Input の size と同じ高さ。表の中は sm */
  size?: FieldSize
}>()
const attrs = useAttrs()
const describedBy = useDescribedBy(() => attrs["aria-describedby"])
</script>

<template>
  <Select.Control>
    <Select.Trigger v-bind="$attrs" :data-size="size" :aria-describedby="describedBy"><slot /></Select.Trigger>
  </Select.Control>
</template>
