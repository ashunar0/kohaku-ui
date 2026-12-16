import { part } from "./part"
import TableCell from "./TableCell.vue"
import TableHead from "./TableHead.vue"
import TableRoot from "./TableRoot.vue"
import TableRow from "./TableRow.vue"
import TableRowHeader from "./TableRowHeader.vue"

/** 行と列に並べたデータ。並べ替えやページ送りの処理は持たない（@kohaku/react と同じ） */
export const Table = {
  Root: TableRoot,
  Header: part("header", "thead", "table"),
  Body: part("body", "tbody", "table"),
  Footer: part("footer", "tfoot", "table"),
  Row: TableRow,
  Head: TableHead,
  RowHeader: TableRowHeader,
  Cell: TableCell,
}
