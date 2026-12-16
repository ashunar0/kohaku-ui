import type { ComponentPropsWithoutRef } from "react"
import type { Size } from "./types"
import { VisuallyHidden } from "./visually-hidden"

export type SpinnerProps = ComponentPropsWithoutRef<"span"> & {
  /** sm 16 / md 24（既定）/ lg 32px */
  size?: Size
  /** 読み上げる文言。画面には出ない */
  label?: string
}

/**
 * 読み込み中を示す。role="status" で、label を読み上げる。絵柄は CSS が描く。
 * 隣に「読み込み中」などの文字があるときは、二重に読まれないよう aria-hidden="true" を渡す（docs/contract.md の Spinner）
 */
export function Spinner({ size, label = "読み込み中", ...props }: SpinnerProps) {
  return (
    /* 契約の data-scope / data-part は props より後ろ（docs/contract.md の 1 章） */
    <span data-size={size} role="status" {...props} data-scope="spinner" data-part="root">
      <VisuallyHidden>{label}</VisuallyHidden>
    </span>
  )
}
