<script lang="ts">
/**
 * パンくずの中のリンク。RouterLink を使うときは `asChild` で、slot の要素に属性だけ渡す（@kohaku/react と同じ）
 *   <Breadcrumbs.Item><Breadcrumbs.Link as-child><RouterLink to="/">ホーム</RouterLink></Breadcrumbs.Link></Breadcrumbs.Item>
 *
 * asChild で vnode を複製するため、template ではなく render 関数で書いている（Link と同じ）。
 */
import { firstElement } from "./as-child"
import { cloneVNode, defineComponent, h, type VNode } from "vue"

export default defineComponent({
  name: "KhBreadcrumbsLink",
  // attrs は自分で渡す。自動のフォールスルーと重なると @click が 2 回走る
  inheritAttrs: false,
  props: {
    /** slot の要素に属性を渡すだけにする。kohaku は <a> を出さない */
    asChild: { type: Boolean, default: false },
  },
  setup(props, { slots, attrs }) {
    return () => {
      const nodes: VNode[] = slots.default?.() ?? []
      // attrs より後ろに置いて残す（docs/contract.md の 1 章）
      const own = { "data-scope": "breadcrumb", "data-part": "link" }
      if (props.asChild) {
        const child = firstElement(nodes)
        if (!child) return null
        return cloneVNode(child, { ...attrs, ...own })
      }
      return h("a", { ...attrs, ...own }, nodes)
    }
  },
})
</script>
