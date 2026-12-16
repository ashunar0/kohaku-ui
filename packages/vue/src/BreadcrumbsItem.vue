<script setup lang="ts">
/**
 * href を渡すとリンクを出す。RouterLink を使うときは渡さず、slot に Breadcrumbs.Link を書く。
 * current は現在のページ。リンクにせず aria-current="page" を付ける（@kohaku/react と同じ）
 */
import BreadcrumbsLink from "./BreadcrumbsLink.vue"

defineOptions({ inheritAttrs: false })
defineProps<{ href?: string; current?: boolean }>()
</script>

<template>
  <li v-bind="$attrs" data-scope="breadcrumb" data-part="item">
    <span v-if="current" aria-current="page" data-scope="breadcrumb" data-part="current-link"><slot /></span>
    <BreadcrumbsLink v-else-if="href" :href="href"><slot /></BreadcrumbsLink>
    <slot v-else />
  </li>
</template>
