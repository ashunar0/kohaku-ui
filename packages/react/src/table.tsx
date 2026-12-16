import type { ComponentPropsWithoutRef } from "react"

/* data-scope / data-part は props より後ろに置いて残す（docs/contract.md の 1 章） */
const attrs = (part: string) => ({ "data-scope": "table", "data-part": part })
const flag = (on: boolean | undefined) => (on ? "" : undefined)

/**
 * 行と列に並べたデータ。並べ替えやページ送りの処理は持たない（TanStack Table などに任せる）。
 *
 *   <Table.Root>
 *     <Table.Header>
 *       <Table.Row><Table.Head>科目</Table.Head><Table.Head numeric>金額</Table.Head></Table.Row>
 *     </Table.Header>
 *     <Table.Body>
 *       <Table.Row><Table.Cell>交通費</Table.Cell><Table.Cell numeric>¥12,800</Table.Cell></Table.Row>
 *     </Table.Body>
 *   </Table.Root>
 *
 * Root は、横にはみ出したときにスクロールする div で <table> を包む。props は中の <table> に渡す。
 * 包む div を自分で持ちたいとき（仮想スクロールなど）は、Root を使わず
 * data-scope="table" と data-part（root / table）を自分で書く。
 */
export type TableRootProps = ComponentPropsWithoutRef<"table">

/** 以前の書き方（中に素の thead / tr / td を書く）。書き換えが済んだら消す */
function Plain(props: TableRootProps) {
  return <div data-kh="table"><table {...props} /></div>
}

function Root(props: TableRootProps) {
  return (
    <div {...attrs("root")}>
      <table {...props} {...attrs("table")} />
    </div>
  )
}

function Header(props: ComponentPropsWithoutRef<"thead">) {
  return <thead {...props} {...attrs("header")} />
}

function Body(props: ComponentPropsWithoutRef<"tbody">) {
  return <tbody {...props} {...attrs("body")} />
}

/** 合計の行など */
function Footer(props: ComponentPropsWithoutRef<"tfoot">) {
  return <tfoot {...props} {...attrs("footer")} />
}

export type TableRowProps = ComponentPropsWithoutRef<"tr"> & {
  /** 選択中の行。見た目だけなので、選択中であることは行の中のチェックボックスなどで伝える */
  selected?: boolean
  /** 該当なしの行。中の Cell は 1 つだけにし、colSpan で全列をまたぐ */
  empty?: boolean
}

function Row({ selected, empty, ...props }: TableRowProps) {
  return <tr data-selected={flag(selected)} data-empty={flag(empty)} {...props} {...attrs("row")} />
}

type CellOptions = {
  /** 金額や件数。右に寄せ、数字の幅をそろえる */
  numeric?: boolean
  /** 列を中身の幅まで縮め、折り返さない（番号・日付・状態・操作） */
  fit?: boolean
  /** 横の揃え。既定は start。数字は numeric を使う */
  align?: "start" | "center" | "end"
}
const cell = ({ numeric, fit, align }: CellOptions) => ({ "data-numeric": flag(numeric), "data-fit": flag(fit), "data-align": align })

export type TableHeadProps = Omit<ComponentPropsWithoutRef<"th">, "align"> & CellOptions
export type TableCellProps = Omit<ComponentPropsWithoutRef<"td">, "align"> & CellOptions

/** 列の見出し */
function Head({ numeric, fit, align, ...props }: TableHeadProps) {
  return <th scope="col" {...cell({ numeric, fit, align })} {...props} {...attrs("head")} />
}

/** 行の見出し（部署別の集計の部署名など）。見た目は Cell と同じで、読み上げでは見出しになる */
function RowHeader({ numeric, fit, align, ...props }: TableHeadProps) {
  return <th scope="row" {...cell({ numeric, fit, align })} {...props} {...attrs("cell")} />
}

function Cell({ numeric, fit, align, ...props }: TableCellProps) {
  return <td {...cell({ numeric, fit, align })} {...props} {...attrs("cell")} />
}

export const Table = Object.assign(Plain, { Root, Header, Body, Footer, Row, Head, RowHeader, Cell })
