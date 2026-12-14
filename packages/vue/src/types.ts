/** docs/contract.md の軸。CSS が見た目を用意しているかに関係なく、契約の値をすべて受けて属性に出す */
export type Tone = "neutral" | "accent" | "success" | "danger" | "warning" | "info"
export type Emphasis = "solid" | "subtle" | "outline" | "surface" | "plain"
export type Size = "xs" | "sm" | "md" | "lg"
export type FieldSize = "sm" | "md" | "lg"

/** kohaku の間隔トークンの番号。4 = --kh-space-4 = 16px（Tailwind の gap-4 と同じ） */
export type Space = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8
