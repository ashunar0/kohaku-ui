import type { ComponentPropsWithoutRef } from "react"

export type VisuallyHiddenProps = ComponentPropsWithoutRef<"span">

/** 画面には出さず、読み上げにだけ出す（アイコンだけの列の見出しなど） */
export function VisuallyHidden(props: VisuallyHiddenProps) {
  /* 契約の data-scope / data-part は props より後ろ（docs/contract.md の 1 章） */
  return <span {...props} data-scope="visually-hidden" data-part="root" />
}
