/** docs/contract.md の軸。CSS が見た目を用意しているかに関係なく、契約の値をすべて受けて属性に出す */
export type Tone = "neutral" | "accent" | "success" | "danger" | "warning" | "info"
export type Emphasis = "solid" | "subtle" | "outline" | "surface" | "plain"
export type Size = "xs" | "sm" | "md" | "lg"
export type FieldSize = "sm" | "md" | "lg"

/** data-* に渡す前に undefined を落とす。false も属性を消す */
export const attr = (v: string | boolean | undefined) =>
  v === undefined || v === false ? undefined : v === true ? "" : v
