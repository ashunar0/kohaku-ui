import type { ComponentPropsWithoutRef, ReactNode } from "react"
import type { Emphasis, Tone } from "./types"

type Div = ComponentPropsWithoutRef<"div">

export type AlertRootProps = Div & {
  tone?: Tone
  /** surface で地を塗る。主張が強いので 1 画面に 1 枚まで */
  emphasis?: Emphasis
}

export type AlertProps = AlertRootProps & {
  icon?: ReactNode
  title?: ReactNode
  children?: ReactNode
}

/**
 * role は付けない。あとから表示する Alert には、使う側が role="alert" などを渡す（docs/contract.md の Alert）
 */
function Root({ tone, emphasis, ...props }: AlertRootProps) {
  return (
    <div
      data-tone={tone}
      data-emphasis={emphasis}
      {...props}
      /* 契約の data-scope / data-part は props より後ろ（docs/contract.md の 1 章） */
      data-scope="alert"
      data-part="root"
    />
  )
}

const part = (name: string) =>
  function Part(props: Div) {
    return <div {...props} data-scope="alert" data-part={name} />
  }

/** 空なら tone ごとの絵柄を CSS が描く。svg を入れるとそちらを表示する */
function AlertIcon(props: ComponentPropsWithoutRef<"span">) {
  return <span {...props} data-scope="alert" data-part="icon" />
}

const Title = part("title")
/** 箇条書きは Alert.List を中に置く */
const Description = part("description")

/** Description の中に置く箇条書き。中は <li> をそのまま書く。点は付けない */
function List(props: ComponentPropsWithoutRef<"ul">) {
  return <ul {...props} data-scope="alert" data-part="list" />
}

/**
 * icon / title / children を渡す簡易形。
 * 細かく組みたいときは Alert.Root と part を直接使う。
 */
export function Alert({ icon, title, children, ...props }: AlertProps) {
  // tone に既定の絵柄があるので、icon を渡さなくても空の箱を置く。neutral は絵柄を持たない
  const hasGlyph = props.tone !== undefined && props.tone !== "neutral"
  return (
    <Root {...props}>
      {icon || hasGlyph ? <AlertIcon>{icon || null}</AlertIcon> : null}
      {title ? <Title>{title}</Title> : null}
      {children ? <Description>{children}</Description> : null}
    </Root>
  )
}

Alert.Root = Root
Alert.Icon = AlertIcon
Alert.Title = Title
Alert.Description = Description
Alert.List = List
Alert.Actions = part("actions")
