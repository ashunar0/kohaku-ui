<script setup lang="ts">
/** 行の見出し。見た目は Cell と同じで、読み上げでは見出しになる（@kohaku/react と同じ） */
defineOptions({ inheritAttrs: false })
defineProps<{
  /** 金額や件数。右に寄せ、数字の幅をそろえる */
  numeric?: boolean
  /** 列を中身の幅まで縮め、折り返さない（番号・日付・状態・操作） */
  fit?: boolean
  /** 横の揃え。既定は start。数字は numeric を使う */
  align?: "start" | "center" | "end"
}>()
</script>

<template>
  <th scope="row" :data-numeric="numeric ? '' : undefined" :data-fit="fit ? '' : undefined" :data-align="align" v-bind="$attrs" data-scope="table" data-part="cell"><slot /></th>
</template>
