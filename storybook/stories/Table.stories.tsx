import type { Meta, StoryObj } from "@storybook/react-vite"
import { Badge, Checkbox, HStack, Icon, IconButton, Switch, Table, Tooltip } from "@kohaku/react"
import { useState } from "react"

const rows = [
  { id: "EX-1042", date: "11/10", name: "佐藤 美咲", dept: "営業部", cat: "交通費", amount: "¥12,800", status: "承認待ち", v: "warning" as const },
  { id: "EX-1041", date: "11/09", name: "田中 健太", dept: "開発部", cat: "会議費", amount: "¥3,240", status: "承認済み", v: "success" as const },
  { id: "EX-1040", date: "11/08", name: "鈴木 大輔", dept: "マーケティング部", cat: "広告宣伝費", amount: "¥48,000", status: "差し戻し", v: "danger" as const },
  { id: "EX-1039", date: "11/07", name: "高橋 由美", dept: "人事部", cat: "消耗品費", amount: "¥1,980", status: "下書き", v: "neutral" as const },
]

const More = ({ label }: { label: string }) => (
  <IconButton size="sm" emphasis="ghost" label={label}>
    <Icon><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" /></Icon>
  </IconButton>
)

const meta = {
  title: "Data/Table",
  component: Table.Root,
} satisfies Meta<typeof Table.Root>

export default meta
type Story = StoryObj<typeof meta>

/** 数値の列は numeric、縮める列は fit。見出しと中身の両方に付ける */
export const Default: Story = {
  render: () => (
    <Table.Root>
      <Table.Header>
        <Table.Row>
          <Table.Head fit>申請番号</Table.Head>
          <Table.Head>科目</Table.Head>
          <Table.Head numeric>金額</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {rows.map((r) => (
          <Table.Row key={r.id}>
            <Table.Cell fit>{r.id}</Table.Cell>
            <Table.Cell>{r.cat}</Table.Cell>
            <Table.Cell numeric>{r.amount}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  ),
}

/**
 * 実際の一覧に組んだところ。行の高さは padding でなく高さで決めているので、
 * 2 段のセル・チェックボックス・ボタンが入っても全行 48px にそろう。
 * 行ごとの操作はボタンを並べず「…」1 つにまとめる
 */
export const InList: Story = {
  render: function Render() {
    const [picked, setPicked] = useState<string[]>(["EX-1041"])
    const all = picked.length === rows.length
    return (
      <Table.Root>
        <Table.Header>
          <Table.Row>
            <Table.Head>
              <Checkbox
                aria-label="すべて選択"
                checked={all ? true : picked.length > 0 ? "indeterminate" : false}
                onCheckedChange={(d) => setPicked(d.checked ? rows.map((r) => r.id) : [])}
              />
            </Table.Head>
            <Table.Head fit>申請番号</Table.Head>
            <Table.Head fit>申請日</Table.Head>
            <Table.Head>申請者</Table.Head>
            <Table.Head>科目</Table.Head>
            <Table.Head numeric>金額</Table.Head>
            <Table.Head fit>状態</Table.Head>
            <Table.Head fit><span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>操作</span></Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {rows.map((r) => (
            <Table.Row key={r.id} selected={picked.includes(r.id)}>
              <Table.Cell>
                <Checkbox
                  aria-label={`${r.id} を選択`}
                  checked={picked.includes(r.id)}
                  onCheckedChange={(d) => setPicked((p) => (d.checked ? [...p, r.id] : p.filter((x) => x !== r.id)))}
                />
              </Table.Cell>
              <Table.Cell fit>{r.id}</Table.Cell>
              <Table.Cell fit>{r.date}</Table.Cell>
              <Table.Cell>
                <span style={{ display: "flex", flexDirection: "column" }}>
                  <strong>{r.name}</strong>
                  <small style={{ fontSize: "var(--kh-text-sm)", color: "var(--kh-color-fg-muted)" }}>{r.dept}</small>
                </span>
              </Table.Cell>
              <Table.Cell>{r.cat}</Table.Cell>
              <Table.Cell numeric>{r.amount}</Table.Cell>
              <Table.Cell fit><Badge tone={r.v}>{r.status}</Badge></Table.Cell>
              <Table.Cell fit><More label={`${r.id} の操作`} /></Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    )
  },
}

/** 行の状態。上から 通常 / 選択中（selected）。ホバーは通常の行に乗せて確かめる */
export const States: Story = {
  render: () => (
    <Table.Root>
      <Table.Header>
        <Table.Row>
          <Table.Head><Checkbox aria-label="すべて選択" checked="indeterminate" /></Table.Head>
          <Table.Head>状態</Table.Head>
          <Table.Head numeric>金額</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell><Checkbox aria-label="通常の行を選択" /></Table.Cell>
          <Table.Cell>通常</Table.Cell>
          <Table.Cell numeric>¥12,800</Table.Cell>
        </Table.Row>
        <Table.Row selected>
          <Table.Cell><Checkbox aria-label="選択中の行を選択" defaultChecked /></Table.Cell>
          <Table.Cell>選択中（data-selected）</Table.Cell>
          <Table.Cell numeric>¥3,240</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table.Root>
  ),
}

/** 該当なしの表。行に empty を付け、1 つのセルで全列をまたぐ。ホバーの地は付かない */
export const Empty: Story = {
  render: () => (
    <Table.Root>
      <Table.Header>
        <Table.Row>
          <Table.Head fit>申請番号</Table.Head>
          <Table.Head>科目</Table.Head>
          <Table.Head numeric>金額</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row empty>
          <Table.Cell colSpan={3}>条件に合う申請はありません。</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table.Root>
  ),
}

/** 集計表。行の頭は RowHeader（読み上げでは見出し。太字にしない）、合計の行は Footer（表頭と同じ地で表を閉じる） */
export const Totals: Story = {
  render: () => (
    <Table.Root>
      <Table.Header>
        <Table.Row>
          <Table.Head>部署</Table.Head>
          <Table.Head numeric>件数</Table.Head>
          <Table.Head numeric>金額</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row><Table.RowHeader>マーケティング</Table.RowHeader><Table.Cell numeric>9</Table.Cell><Table.Cell numeric>¥1,284,000</Table.Cell></Table.Row>
        <Table.Row><Table.RowHeader>営業部</Table.RowHeader><Table.Cell numeric>18</Table.Cell><Table.Cell numeric>¥412,300</Table.Cell></Table.Row>
        <Table.Row><Table.RowHeader>開発部</Table.RowHeader><Table.Cell numeric>24</Table.Cell><Table.Cell numeric>¥298,640</Table.Cell></Table.Row>
      </Table.Body>
      <Table.Footer>
        <Table.Row><Table.RowHeader>合計</Table.RowHeader><Table.Cell numeric>51</Table.Cell><Table.Cell numeric>¥1,994,940</Table.Cell></Table.Row>
      </Table.Footer>
    </Table.Root>
  ),
}

const Help = ({ label, text }: { label: string; text: string }) => (
  <Tooltip.Root openDelay={200}>
    <Tooltip.Trigger asChild>
      <IconButton size="xs" emphasis="ghost" label={`「${label}」の説明`}>
        <Icon><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><path d="M12 17h.01" /></Icon>
      </IconButton>
    </Tooltip.Trigger>
    <Tooltip.Content>{text}</Tooltip.Content>
  </Tooltip.Root>
)

/**
 * 列の幅と揃え。既定はブラウザが中身の長さに応じて余りを配る。表ごとに次で決める。
 *
 * - `fit` 中身ぴったり（余りをもらわない）
 * - `style={{ width: "30%" }}` 余りの取り分（割合でも rem でも）
 * - `align="center" | "end"` 揃え（数字は `numeric`）。セルの中の箱（ラベルなしの Switch）も寄る
 * - セルの中で文字とアイコンを並べるときは `HStack`（セルの揃えに従う）
 *
 * **空きは揃えの反対側に出る。** 左寄せの列と右寄せの列が隣り合うときは、右寄せの列を `fit` にする
 * （空きが数字の左に出ると、左隣の列が広く・数字が右隣に詰まって見える）
 */
export const Columns: Story = {
  render: () => (
    <Table.Root>
      <Table.Header>
        <Table.Row>
          <Table.Head style={{ width: "30%" }}>科目名</Table.Head>
          <Table.Head style={{ width: "30%" }}>税区分</Table.Head>
          <Table.Head numeric fit>
            <HStack gap="2xs">上限額<Help label="上限額" text="上限額を超える申請には、承認時に警告が表示されます。" /></HStack>
          </Table.Head>
          <Table.Head align="center" style={{ width: "20%" }}>
            <HStack gap="2xs">有効<Help label="有効" text="無効にした科目は、経費申請で選択できなくなります。" /></HStack>
          </Table.Head>
          <Table.Head fit>操作</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {[["交通費", "課税仕入 10%", "—"], ["宿泊費", "課税仕入 10%", "¥15,000"], ["新聞図書費", "課税仕入 8%（軽減）", "—"]].map(([n, t, l]) => (
          <Table.Row key={n}>
            <Table.RowHeader>{n}</Table.RowHeader>
            <Table.Cell>{t}</Table.Cell>
            <Table.Cell numeric fit>{l}</Table.Cell>
            <Table.Cell align="center"><Switch defaultChecked aria-label={`${n} を有効にする`} /></Table.Cell>
            <Table.Cell fit><More label={`${n} の操作`} /></Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  ),
}

/** 行と表頭の高さは L3 トークンで寄せられる。祖先に置けば中の表がまとめて変わる */
export const Compact: Story = {
  render: () => (
    <div style={{ ["--kh-table-row-height" as string]: "2.5rem", ["--kh-table-head-height" as string]: "2.25rem" }}>
      <Table.Root>
        <Table.Header>
          <Table.Row>
            <Table.Head fit>申請番号</Table.Head>
            <Table.Head>科目</Table.Head>
            <Table.Head numeric>金額</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {rows.map((r) => (
            <Table.Row key={r.id}>
              <Table.Cell fit>{r.id}</Table.Cell>
              <Table.Cell>{r.cat}</Table.Cell>
              <Table.Cell numeric>{r.amount}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </div>
  ),
}
