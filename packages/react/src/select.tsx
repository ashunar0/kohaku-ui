import { Select as Ark, Portal } from "@ark-ui/react"
import type { ComponentPropsWithoutRef } from "react"
import { useDescribedBy } from "./field-context"
import type { FieldSize } from "./types"

export type SelectTriggerProps = ComponentPropsWithoutRef<typeof Ark.Trigger> & {
  /** Input の size と同じ高さ。表の中は sm */
  size?: FieldSize
}
export type SelectContentProps = ComponentPropsWithoutRef<typeof Ark.Content>

/** Control を内側に隠す。Field の補足文とエラー文は、操作するボタンの説明にする（Ark は送信用の隠れた select にだけ付ける） */
function Trigger({ size, children, ...props }: SelectTriggerProps) {
  const describedBy = useDescribedBy(props["aria-describedby"])
  return (
    <Ark.Control>
      <Ark.Trigger data-size={size} {...props} aria-describedby={describedBy}>{children}</Ark.Trigger>
    </Ark.Control>
  )
}

/** Portal / Positioner を内側に隠す */
function Content({ children, ...props }: SelectContentProps) {
  return (
    <Portal>
      <Ark.Positioner>
        <Ark.Content {...props}>{children}</Ark.Content>
      </Ark.Positioner>
    </Portal>
  )
}

export const Select = {
  ...Ark,
  Trigger,
  Content,
  Control: Ark.Control,
  Positioner: Ark.Positioner,
  RawTrigger: Ark.Trigger,
  RawContent: Ark.Content,
}
