import { defineComponent, h } from "vue"

/** data-part を付けるだけの箱。Card / Alert の part に使う。scope を渡すと data-scope も付ける */
export const part = (name: string, tag = "div", scope?: string) =>
  defineComponent({
    name: `Kh${name[0]!.toUpperCase()}${name.slice(1)}`,
    setup: (_, { slots }) => () => h(tag, { "data-scope": scope, "data-part": name }, slots.default?.()),
  })
