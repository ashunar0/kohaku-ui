<script setup lang="ts">
/**
 * 入力した文字で候補を絞り込んで選ぶ欄（@kohaku/react と同じ）。props・v-model は Ark の Root に流れる。
 *
 * Ark の既定から変えているもの:
 *   openOnClick    入力欄を押したら候補を出す（Select と同じ）
 *   inputBehavior  打つと先頭の候補が選ばれた状態になり、Enter で決まる
 */
import { Combobox } from "@ark-ui/vue"
import { translations } from "./combobox-text"

defineOptions({ inheritAttrs: false })
</script>

<template>
  <Combobox.Root open-on-click input-behavior="autohighlight" :translations="translations" v-bind="($attrs as any)"><slot /></Combobox.Root>
</template>
