<script lang="ts">
/**
 * サイドバーの項目。RouterLink を使うときは `asChild` で、slot の要素に属性だけ渡す（@kohaku/react と同じ）
 *   <Sidebar.MenuButton as-child current><RouterLink to="/">経費申請</RouterLink></Sidebar.MenuButton>
 *
 * asChild で vnode を複製するため、template ではなく render 関数で書いている（Link と同じ）。
 */
import { firstElement } from "./as-child"
import { cloneVNode, defineComponent, h, type VNode } from "vue"

export default defineComponent({
  name: "KhSidebarMenuButton",
  // attrs は自分で渡す。自動のフォールスルーと重なると @click が 2 回走る
  inheritAttrs: false,
  props: {
    /** 現在のページ。aria-current="page" を付ける */
    current: { type: Boolean, default: false },
    /** 未読がある。太字にし、読み上げに「未読あり」を添える */
    unread: { type: Boolean, default: false },
    /** slot の要素に属性を渡すだけにする。kohaku は <a> を出さない */
    asChild: { type: Boolean, default: false },
  },
  setup(props, { slots, attrs }) {
    return () => {
      const nodes: VNode[] = slots.default?.() ?? []
      const all = {
        ...(props.current ? { "aria-current": "page" as const } : {}),
        ...(props.unread ? { "aria-description": "未読あり", "data-unread": "" } : {}),
        ...attrs,
        // attrs より後ろに置いて残す（docs/contract.md の 1 章）
        "data-scope": "sidebar",
        "data-part": "menu-button",
      }
      if (props.asChild) {
        const child = firstElement(nodes)
        if (!child) return null
        return cloneVNode(child, all)
      }
      return h("a", all, nodes)
    }
  },
})
</script>
