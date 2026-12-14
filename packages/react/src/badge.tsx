import type { ComponentPropsWithoutRef } from "react"
import type { Emphasis, Size, Tone } from "./types"

export type BadgeProps = ComponentPropsWithoutRef<"span"> & {
  tone?: Tone
  emphasis?: Emphasis
  size?: Size
}

export function Badge({ tone, emphasis, size, ...props }: BadgeProps) {
  return <span data-scope="badge" data-part="root" data-tone={tone} data-emphasis={emphasis} data-size={size} {...props} />
}
