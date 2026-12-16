import type { ComponentPropsWithoutRef, ReactNode } from "react"

export type DescriptionListProps = ComponentPropsWithoutRef<"dl">
export type DescriptionListItemProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
  /** 項目名 */
  term: ReactNode
  /** 値 */
  children?: ReactNode
  /** 項目名のそろえ方。既定は値の 1 行目のベースライン。アイコンと名前を横に並べた 1 行の値は center */
  align?: "baseline" | "center"
}

/* data-scope / data-part は props より後ろに置いて残す（docs/contract.md の 1 章） */
const attrs = (part: string) => ({ "data-scope": "description-list", "data-part": part })

/**
 * 項目名と値の並び（申請の詳細など）。項目名を左の列にそろえ、1 項目 1 行で並べる。
 * 項目名の列の幅は --kh-description-list-term-width（既定 8rem）。
 *
 *   <DescriptionList>
 *     <DescriptionList.Item term="部署">営業部</DescriptionList.Item>
 *   </DescriptionList>
 */
export function DescriptionList(props: DescriptionListProps) {
  return <dl {...props} {...attrs("root")} />
}

function Item({ term, align, children, ...props }: DescriptionListItemProps) {
  return (
    <div data-align={align} {...props} {...attrs("item")}>
      <dt {...attrs("term")}>{term}</dt>
      <dd {...attrs("details")}>{children}</dd>
    </div>
  )
}
DescriptionList.Item = Item
