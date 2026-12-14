import { Children, cloneElement, isValidElement, type ComponentPropsWithoutRef, type ReactElement } from "react"
import type { Emphasis, Size } from "./types"

type Div = ComponentPropsWithoutRef<"div">

export type CardRootProps = Div & {
  emphasis?: Emphasis
  size?: Size
  /** 地から浮かせる。並べて置くカードは flat のままにする */
  elevated?: boolean
  /** header / footer の境界に線を引く。既定は余白だけで区切る */
  divided?: boolean
}

function Root({ emphasis, size, elevated, divided, ...props }: CardRootProps) {
  return (
    <div
      data-scope="card"
      data-part="root"
      data-emphasis={emphasis}
      data-size={size}
      data-elevated={elevated ? "" : undefined}
      data-divided={divided ? "" : undefined}
      {...props}
    />
  )
}

const part = (name: string, tag: "div" | "p" = "div") =>
  function Part(props: Div) {
    const Tag = tag as "div"
    return <Tag data-scope="card" data-part={name} {...props} />
  }

export type CardTitleProps = ComponentPropsWithoutRef<"h3"> & {
  /**
   * 子の要素に属性だけ渡す。見出しのレベルを画面に合わせるときに使う（既定は h3）
   *   <Card.Title asChild><h2>経費の内訳</h2></Card.Title>
   */
  asChild?: boolean
}

function Title({ asChild, children, ...props }: CardTitleProps) {
  if (asChild) {
    const child = Children.only(children)
    if (!isValidElement(child)) return null
    /* 利用側が child に直接書いた属性を勝たせる（Link の asChild と同じ） */
    return cloneElement(child as ReactElement<Record<string, unknown>>, {
      "data-scope": "card",
      "data-part": "title",
      ...props,
      ...(child.props as Record<string, unknown>),
    })
  }
  return <h3 data-scope="card" data-part="title" {...props}>{children}</h3>
}

export const Card = {
  Root,
  Header: part("header"),
  Body: part("body"),
  Footer: part("footer"),
  Title,
  Description: part("description", "p"),
}
