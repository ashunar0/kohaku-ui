<script setup lang="ts">
/** Control と開閉のボタンを内側に隠す。Field の補足文とエラー文もつなぐ（@kohaku/react と同じ） */
import { Combobox, useComboboxContext } from "@ark-ui/vue"
import { useAttrs } from "vue"
import { useDescribedBy } from "./field-context"
import type { FieldSize } from "./types"

defineOptions({ inheritAttrs: false })
defineProps<{
  /** Input・Select の size と同じ高さ */
  size?: FieldSize
}>()
const attrs = useAttrs()
const api = useComboboxContext()
const describedBy = useDescribedBy(() => attrs["aria-describedby"])

/* 文字を全部消したら選択も外す。Ark の既定では、欄を離れたときに前の値が戻り、空にできない */
function onInput(e: Event) {
  if (!api.value.multiple && (e.target as HTMLInputElement).value === "") api.value.setValue([])
}

/* 札を外すと、押したボタンごと消えてフォーカスが行き場を失う。入力欄に移す。枠の余白を押したときも同じ */
function focusInput(e: MouseEvent) {
  if (e.target === e.currentTarget || (e.target as Element).closest('[data-scope="tag"][data-part="remove"]')) api.value.focus()
}
</script>

<template>
  <Combobox.Control :data-size="size" @click="focusInput">
    <!-- 複数選ぶときに、選んだものを Tag で並べる -->
    <slot />
    <!-- 複数選ぶときは、選ぶたびに入力欄が空になる。required のままだと、選んであっても送信が止まる -->
    <Combobox.Input
      v-bind="{ ...(api.multiple && api.hasSelectedItems ? { required: false } : {}), ...$attrs }"
      :aria-describedby="describedBy"
      @input="onInput"
    />
    <Combobox.Trigger />
  </Combobox.Control>
</template>
