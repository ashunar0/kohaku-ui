<script lang="ts">
/**
 * docs/contract.md の Icon。Lucide 等の SVG に大きさの規約を与える。
 * 期待する幾何: viewBox 0 0 24 24 / stroke-width 2 / round / currentColor
 *
 * 使い方は 2 つ（@kohaku/react と同じ）。
 *
 * 1. パスを slot に書く（kohaku が <svg> を出す）
 *      <Icon><path d="…" /></Icon>
 *
 * 2. `asChild` で、既に <svg> を出すコンポーネントをそのまま通す
 *      <Icon as-child><Search /></Icon>
 *
 * asChild で vnode を複製するため、template ではなく render 関数で書いている。
 */
import { firstElement } from "./as-child"
import { cloneVNode, defineComponent, h, type PropType, type VNode } from "vue"
import type { Size } from "./types"

export default defineComponent({
  name: "KhIcon",
  // Ark に as-child で渡されても契約の data-scope / data-part を残すため、attrs は自分で先に渡す（docs/contract.md の 1 章）
  inheritAttrs: false,
  props: {
    /** kohaku は sm / md（既定）/ lg / xl を用意している */
    size: { type: String as PropType<Size>, default: undefined },
    /** slot の <svg> に data-* を付けるだけにする。kohaku は <svg> を出さない */
    asChild: { type: Boolean, default: false },
  },
  setup(props, { slots, attrs }) {
    return () => {
      const nodes: VNode[] = slots.default?.() ?? []

      if (props.asChild) {
        const child = firstElement(nodes)
        if (!child) return null
        return cloneVNode(child, {
          ...attrs,
          "data-scope": "icon",
          "data-part": "root",
          "data-size": props.size,
          "aria-hidden": "true",
        })
      }

      return h(
        "svg",
        {
          ...attrs,
          "data-scope": "icon",
          "data-part": "root",
          "data-size": props.size,
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "aria-hidden": "true",
        },
        nodes,
      )
    }
  },
})
</script>
