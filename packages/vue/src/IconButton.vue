<script setup lang="ts">
/**
 * アイコンだけのボタン。正方形になる。
 *
 * `label` は必須。アイコンしか無いので、名前が無いと読み上げで「ボタン」になる。
 * 書くのは「操作の名前」で、絵柄の名前ではない（虫眼鏡なら「拡大」ではなく「探す」）。
 * 中身は Button なので tone / emphasis / size / loading はそのまま使える（契約では Button に data-icon）。
 */
import Button from "./Button.vue"
import type { Emphasis, Size, Tone } from "./types"

defineProps<{
  label: string
  tone?: Tone
  emphasis?: Emphasis
  size?: Size
  type?: "button" | "submit" | "reset"
  loading?: boolean
  /** slot の要素に見た目だけ渡す（Button と同じ） */
  asChild?: boolean
  /** 右上に点を出す（未読があるときなど）。点は読み上げないので、label にも状態を書く */
  indicator?: boolean
}>()
</script>

<template>
  <Button
    data-icon=""
    :data-indicator="indicator ? '' : undefined"
    :aria-label="label"
    :tone="tone"
    :emphasis="emphasis"
    :size="size"
    :type="type ?? 'button'"
    :loading="loading"
    :as-child="asChild"
  ><slot /></Button>
</template>
