import { defineComponent, h } from "vue"

/** data-part を付けるだけの箱。Card / Alert の part に使う。scope を渡すと data-scope も付ける */
export const part = (name: string, tag = "div", scope?: string) =>
  defineComponent({
    name: `Kh${name[0]!.toUpperCase()}${name.slice(1)}`,
    // scope を持つ（契約の）部品は、Ark に as-child で渡されても data-scope / data-part を残す（docs/contract.md の 1 章）
    inheritAttrs: !scope,
    setup: (_, { slots, attrs }) => () =>
      h(tag, scope ? { ...attrs, "data-scope": scope, "data-part": name } : { "data-part": name }, slots.default?.()),
  })
