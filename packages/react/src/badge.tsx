import type { ComponentPropsWithoutRef } from "react"
import type { Emphasis, Size, Tone } from "./types"

export type BadgeProps = ComponentPropsWithoutRef<"span"> & {
  tone?: Tone
  emphasis?: Emphasis
  size?: Size
}

export function Badge({ tone, emphasis, size, ...props }: BadgeProps) {
  /* 契約の data-scope / data-part は props より後ろ（Ark に asChild で渡されても残す。docs/contract.md の 1 章） */
  return <span data-tone={tone} data-emphasis={emphasis} data-size={size} {...props} data-scope="badge" data-part="root" />
}
