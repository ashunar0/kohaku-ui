<script lang="ts">
/**
 * Card の見出し。既定は <h3>。
 * 見出しのレベルを画面に合わせるときは `asChild` で、slot の要素に属性だけ渡す（@kohaku/react と同じ）
 *   <Card.Title as-child><h2>経費の内訳</h2></Card.Title>
 *
 * asChild で vnode を複製するため、template ではなく render 関数で書いている（Link と同じ）。
 */
import { firstElement } from "./as-child"
import { cloneVNode, defineComponent, h, type VNode } from "vue"

export default defineComponent({
  name: "KhCardTitle",
  // attrs は自分で渡す。自動のフォールスルーと重なると @click が 2 回走る
  inheritAttrs: false,
  props: {
    asChild: { type: Boolean, default: false },
  },
  setup(props, { slots, attrs }) {
    return () => {
      const nodes: VNode[] = slots.default?.() ?? []
      const own = { "data-scope": "card", "data-part": "title" }
      if (props.asChild) {
        const child = firstElement(nodes)
        if (!child) return null
        return cloneVNode(child, { ...attrs, ...own })
      }
      return h("h3", { ...attrs, ...own }, nodes)
    }
  },
})
</script>
