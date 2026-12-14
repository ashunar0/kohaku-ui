/** docs/contract.md の軸。CSS が見た目を用意しているかに関係なく、契約の値をすべて受けて属性に出す */
export type Tone = "neutral" | "accent" | "success" | "danger" | "warning" | "info"
export type Emphasis = "solid" | "subtle" | "outline" | "surface" | "ghost" | "plain"
export type Size = "xs" | "sm" | "md" | "lg" | "xl"
/** Stack の間隔。名前は段の順番だけを決め、長さはデザインシステムが決める（kohaku は stack.css の先頭） */
export type Gap = "none" | "2xs" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl"
export type FieldSize = "sm" | "md" | "lg"

/** data-* に渡す前に undefined を落とす。false も属性を消す */
export const attr = (v: string | boolean | undefined) =>
  v === undefined || v === false ? undefined : v === true ? "" : v
