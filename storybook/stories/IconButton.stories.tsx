import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button, Group, Icon, IconButton, Input, Tooltip } from "@kohaku/react"

const Search = () => (
  <Icon><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></Icon>
)

/**
 * アイコンだけのボタン。CSS は Button と同じで `data-icon` が付くだけなので、
 * tone / emphasis / size / state はそのまま効く。幅は `--kh-button-height` を見るので
 * 祖先でサイズを寄せても正方形のまま付いてくる。
 *
 * emphasis を指定しなければ ghost（docs/contract.md。ツールバーに並べる前提で控えめにする）。
 * 塗りにしたいときは emphasis="solid" を書く。
 *
 * `label` は必須。アイコンしか無いので名前が無いと読み上げが「ボタン」になる。
 * 書くのは **操作の名前**で、絵柄の名前ではない（虫眼鏡なら「拡大」ではなく「探す」）。
 *
 * Button に入っている和文の光学補正（`--kh-icon-optical-shift`）は、隣に文字が
 * 無いと 0.5px 上にずれるだけなので `data-icon` では切ってある。
 */
const meta = {
  title: "Core/IconButton",
  component: IconButton,
  args: { label: "探す", children: <Search /> },
} satisfies Meta<typeof IconButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** 状態を並べたもの。dark でも見る */
export const States: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "1rem" }}>
      <div style={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
        {([["solid", { emphasis: "solid" }], ["outline", { emphasis: "outline" }], ["ghost", { emphasis: "ghost" }], ["danger", { tone: "danger" }]] as const).map(([v, props]) => (
          <IconButton key={v} {...props} label={`${v} の操作`}><Search /></IconButton>
        ))}
        <span style={{ fontSize: ".75rem", color: "var(--kh-color-fg-faint)" }}>tone / emphasis</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
        {(["xs", "sm", "md", "lg"] as const).map((sz) => (
          <IconButton key={sz} emphasis="outline" size={sz} label={`${sz} の操作`}><Search /></IconButton>
        ))}
        <span style={{ fontSize: ".75rem", color: "var(--kh-color-fg-faint)" }}>size（28 / 36 / 40 / 44）</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
        <IconButton emphasis="outline" disabled label="無効な操作"><Search /></IconButton>
        <IconButton emphasis="outline" loading label="探す"><Search /></IconButton>
        <IconButton emphasis="solid" loading label="探す"><Search /></IconButton>
        <span style={{ fontSize: ".75rem", color: "var(--kh-color-fg-faint)" }}>disabled / loading</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
        <IconButton label="探す"><Search /></IconButton>
        <IconButton tone="danger" label="削除"><Search /></IconButton>
        <IconButton loading label="探す"><Search /></IconButton>
        <span style={{ fontSize: ".75rem", color: "var(--kh-color-fg-faint)" }}>emphasis なし（ghost）/ tone / loading</span>
      </div>
    </div>
  ),
}

const Bell = () => (
  <Icon><path d="M10.268 21a2 2 0 0 0 3.464 0" /><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" /></Icon>
)

/**
 * `indicator` で右上に点を出す（未読があるときなど）。色は accent（赤は失敗・危険な操作の色なので使わない）。
 * 点は読み上げないので、label にも状態を書く（「通知（未読 3 件）」）。件数は出さない（行き先の画面で見せる）
 */
export const Indicator: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
      {(["xs", "sm", "md", "lg"] as const).map((sz) => (
        <IconButton key={sz} emphasis="ghost" size={sz} indicator label="通知（未読 3 件）"><Bell /></IconButton>
      ))}
      <IconButton emphasis="outline" indicator label="通知（未読 3 件）"><Bell /></IconButton>
    </div>
  ),
}

/**
 * 円にしたいとき（ツールバーの ghost など）は L3 トークンで 1 行。
 * Tailwind 併用なら `rounded-full` でも勝つ（利用側は layer の外）。
 */
export const Round: Story = {
  render: () => (
    <div style={{ display: "flex", gap: ".5rem" }}>
      {([["solid", { emphasis: "solid" }], ["outline", { emphasis: "outline" }], ["ghost", { emphasis: "ghost" }]] as const).map(([v, props]) => (
        <IconButton
          key={v}
          {...props}
          label={`${v} の操作`}
          style={{ "--kh-button-radius": "var(--kh-radius-full)" } as never}
        >
          <Search />
        </IconButton>
      ))}
    </div>
  ),
}

/** 入力欄と連結する。Group の中でも潰れず正方形のまま */
export const InGroup: Story = {
  render: () => (
    <Group attached style={{ maxWidth: "20rem" }}>
      <Input placeholder="申請者・摘要で探す" aria-label="申請を探す" />
      <IconButton emphasis="outline" label="探す"><Search /></IconButton>
    </Group>
  ),
}

/**
 * 絵柄の意味が自明でないときは Tooltip を添える。
 * Primer は既定で出すが、kohaku は選択肢を奪わないので利用側が決める。
 */
export const WithTooltip: Story = {
  render: () => (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>
        <IconButton emphasis="ghost" label="内容を見る">
          <Icon><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></Icon>
        </IconButton>
      </Tooltip.Trigger>
      <Tooltip.Content>内容を見る</Tooltip.Content>
    </Tooltip.Root>
  ),
}

/** 文字のボタンと並べたとき、角丸と高さが揃う */
export const WithTextButton: Story = {
  render: () => (
    <div style={{ display: "flex", gap: ".5rem", alignItems: "center" }}>
      <Button emphasis="outline">CSV で書き出す</Button>
      <IconButton emphasis="outline" label="探す"><Search /></IconButton>
    </div>
  ),
}
