<script lang="ts">
/**
 * docs/contract.md の Button（@kohaku/react と同じ）。tone / emphasis / size を属性に出すだけで、見た目は button.css が持つ。
 * attrs は自分で渡す（click を打ち消すため。自動のフォールスルーと重なると @click が 2 回走る）。
 *
 * 処理中のくるくるは CSS が描く（契約。マークアップに置かない）。読み上げは aria-busy に任せる。
 *
 * `as-child` で、slot の要素に見た目だけ渡す。画面を移る操作（<a>・RouterLink）をボタンの形で出すとき
 *   <Button as-child><a href="/new">新しい申請</a></Button>
 * type と loading は渡さない（リンクには無い）。
 *
 * asChild で vnode を複製するため、template ではなく render 関数で書いている（Link と同じ）。
 */
import { firstElement } from "./as-child"
import { cloneVNode, defineComponent, h, type PropType, type VNode } from "vue"
import type { Emphasis, Size, Tone } from "./types"

export default defineComponent({
  name: "KhButton",
  inheritAttrs: false,
  props: {
    tone: String as PropType<Tone>,
    emphasis: String as PropType<Emphasis>,
    size: String as PropType<Size>,
    type: { type: String as PropType<"button" | "submit" | "reset">, default: "button" },
    /** 処理中。くるくるは CSS が描き（幅はそのまま）、押しても何も起きない */
    loading: { type: Boolean, default: false },
    /** slot の要素に見た目だけ渡す。kohaku は <button> を出さない */
    asChild: { type: Boolean, default: false },
  },
  setup(props, { slots, attrs }) {
    return () => {
      const nodes: VNode[] = slots.default?.() ?? []
      // Ark の部品に as-child で渡されると、Ark の data-scope / data-part が attrs で来る。
      // 契約の値を残すため、look は attrs より後ろに書く（docs/contract.md の 1 章、暫定）
      const look = {
        "data-scope": "button",
        "data-part": "root",
        "data-tone": props.tone,
        "data-emphasis": props.emphasis,
        "data-size": props.size,
      }
      if (props.asChild) {
        const child = firstElement(nodes)
        if (!child) return null
        return cloneVNode(child, { ...attrs, ...look })
      }
      // disabled にするとフォーカスが外れるので、押せないことは aria-disabled で伝え、
      // クリック（Enter・Space も含む）と送信を打ち消す
      const bound = props.loading
        ? { ...attrs, "aria-disabled": "true", onClick: (e: Event) => e.preventDefault() }
        : attrs
      return h(
        "button",
        {
          ...bound,
          ...look,
          "data-loading": props.loading ? "" : undefined,
          "aria-busy": props.loading ? "true" : undefined,
          type: props.type,
        },
        nodes,
      )
    }
  },
})
</script>
