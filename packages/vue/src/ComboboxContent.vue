<script setup lang="ts">
/** Teleport / Positioner を内側に隠し、候補が無いときの文言を足す（@kohaku/react と同じ） */
import { Combobox } from "@ark-ui/vue"

defineOptions({ inheritAttrs: false })
withDefaults(defineProps<{
  /** 候補が 1 件も無いときの文言 */
  emptyText?: string
}>(), { emptyText: "該当する候補がありません" })
</script>

<template>
  <Teleport to="body">
    <Combobox.Positioner>
      <Combobox.Content v-bind="$attrs">
        <slot />
        <Combobox.Empty><slot name="empty">{{ emptyText }}</slot></Combobox.Empty>
      </Combobox.Content>
    </Combobox.Positioner>
  </Teleport>
</template>
