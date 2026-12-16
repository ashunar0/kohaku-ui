<script setup lang="ts">
/**
 * Field の外で使う素の入力欄（docs/contract.md の Input）。v-model が使える。
 * Field.Root の中では Ark の <Field.Input> を使うこと
 * （label との紐付けや invalid の伝播は Ark がやる）。
 *
 * #icon を渡すと枠の内側の左に置く（検索の虫眼鏡など）。飾りなので読み上げには出さない。
 * numeric は数字だけが入る欄（金額・数量）。右寄せ・等幅数字・数字用の縦位置になり、
 * inputmode を指定しなければ numeric（数字キーボード）にする。
 * 属性は <input> に流す（@kohaku/react と同じ）。
 */
import type { FieldSize } from "./types"

defineOptions({ inheritAttrs: false })
defineProps<{ size?: FieldSize; numeric?: boolean }>()
const model = defineModel<string | number>()
</script>

<template>
  <span v-if="$slots.icon" :data-size="size" data-scope="input" data-part="control">
    <span data-scope="input" data-part="icon" aria-hidden="true"><slot name="icon" /></span>
    <input v-model="model" :data-size="size" :data-numeric="numeric ? '' : undefined" :inputmode="numeric ? 'numeric' : undefined" v-bind="$attrs" data-scope="input" data-part="root" />
  </span>
  <input v-else v-model="model" :data-size="size" :data-numeric="numeric ? '' : undefined" :inputmode="numeric ? 'numeric' : undefined" v-bind="$attrs" data-scope="input" data-part="root" />
</template>
