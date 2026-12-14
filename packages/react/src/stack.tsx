import type { ComponentPropsWithoutRef } from "react"
import type { Gap } from "./types"

/**
 * docs/contract.md の Stack。縦に積む・横に並べる箱。
 * 既定は契約が決める: 縦 / 折り返さない / gap は md / align は stretch（縦）・center（横）
 */
export type StackProps = ComponentPropsWithoutRef<"div"> & {
  /** row で横に並べる */
  direction?: "row"
  gap?: Gap
  /** 交差軸の揃え（縦なら横、横なら縦） */
  align?: "start" | "center" | "end" | "stretch" | "baseline"
  /** 主軸の揃え */
  justify?: "start" | "center" | "end" | "between"
  /** 幅が足りないとき折り返す */
  wrap?: boolean
}

export function Stack({ direction, gap, align, justify, wrap, ...props }: StackProps) {
  return (
    <div
      data-direction={direction}
      data-gap={gap}
      data-align={align}
      data-justify={justify}
      data-wrap={wrap ? "" : undefined}
      {...props}
      /* 契約の data-scope / data-part は props より後ろ（docs/contract.md の 1 章） */
      data-scope="stack"
      data-part="root"
    />
  )
}

/** Stack の別名（縦）。向きだけを決め、ほかの既定は Stack と同じ */
export type VStackProps = Omit<StackProps, "direction">
export function VStack(props: VStackProps) {
  return <Stack {...props} />
}

/** Stack の別名（横）。向きだけを決め、ほかの既定は Stack と同じ（gap は md、折り返さない） */
export type HStackProps = Omit<StackProps, "direction">
export function HStack(props: HStackProps) {
  return <Stack direction="row" {...props} />
}
