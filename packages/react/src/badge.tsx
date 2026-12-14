import type { ComponentPropsWithoutRef } from "react"

/** docs/contract.md の軸。kohaku が見た目を用意している値は badge.css の先頭に書いてある */
export type BadgeProps = ComponentPropsWithoutRef<"span"> & {
  tone?: "neutral" | "accent" | "success" | "danger" | "warning" | "info"
  emphasis?: "solid" | "subtle" | "outline" | "surface" | "plain"
}

export function Badge({ tone, emphasis, ...props }: BadgeProps) {
  return <span data-scope="badge" data-part="root" data-tone={tone} data-emphasis={emphasis} {...props} />
}
