import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button, Group, Icon } from "@kohaku/react"

const Save = () => (
  <Icon>
    <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
    <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
    <path d="M7 3v4a1 1 0 0 0 1 1h7" />
  </Icon>
)

const meta = {
  title: "Base/Button",
  component: Button,
  args: { children: "保存する" },
  argTypes: {
    tone: { control: "inline-radio", options: [undefined, "neutral", "accent", "success", "danger", "warning", "info"] },
    emphasis: { control: "inline-radio", options: [undefined, "solid", "outline", "ghost"] },
    size: { control: "inline-radio", options: ["xs", "sm", "md", "lg"] },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variants: Story = {
  render: () => (
    <Group>
      <Button>solid</Button>
      <Button emphasis="outline">outline</Button>
      <Button emphasis="ghost">ghost</Button>
      <Button tone="danger">danger</Button>
    </Group>
  ),
}

/** 36 / 40 / 44px。既定は md。モバイルで sm 以下は使わない */
export const Sizes: Story = {
  render: () => (
    <Group>
      <Button size="xs">xs</Button>
      <Button size="sm">sm</Button>
      <Button size="md">md</Button>
      <Button size="lg">lg</Button>
    </Group>
  ),
}

/**
 * アイコンは kohaku が持たない。利用側が Lucide 等から差す。
 * サイズと位置だけ CSS が管理する（和文の ink 中心に合わせる補正込み）。
 */
export const WithIcon: Story = {
  render: () => (
    <Group>
      <Button><Save />保存する</Button>
      <Button emphasis="outline" size="sm"><Save />下書き保存</Button>
    </Group>
  ),
}

export const Disabled: Story = { args: { disabled: true } }

/**
 * 処理中。文字をくるくるに入れ替え、幅はそのまま（並んだボタンが動かない）。
 * くるくるは CSS が ::before で描く（契約。マークアップには data-loading と aria-busy だけ）。
 * disabled にはしない（フォーカスが外れる）。aria-disabled を付けてクリックと送信を打ち消す
 */
export const Loading: Story = {
  render: () => (
    <Group>
      <Button emphasis="outline">差し戻す</Button>
      <Button loading>承認する</Button>
    </Group>
  ),
}

/**
 * 画面を移る操作は <a>（ルーターの Link）にする。`asChild` で子の要素に見た目だけ渡す。
 * <button> で移動すると、新しいタブで開く・URL をコピーするができない。
 * type と loading は渡さない（リンクには無い）
 */
export const AsChild: Story = {
  render: () => (
    <Group>
      <Button asChild><a href="#new">新しい申請</a></Button>
      <Button emphasis="outline" asChild><a href="#list">一覧に戻る</a></Button>
    </Group>
  ),
}

const row = ([name, props]: readonly [string, object]) => [
  <Button key={`${name}-n`} {...props}>{name}</Button>,
  <Button key={`${name}-d`} {...props} disabled>{name}</Button>,
  <Button key={`${name}-l`} {...props} loading>{name}</Button>,
]
const grid = { display: "grid", gridTemplateColumns: "repeat(3, max-content)", gap: "0.75rem 1rem" } as const

/**
 * 状態を並べたもの。左から ふだん / 押せない / 処理中。
 * 下の段は tone（docs/contract.md。既定の emphasis で 6 つを描き分ける）と、tone を付けた outline / ghost
 */
export const States: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <div style={grid}>
        {([["solid", {}], ["outline", { emphasis: "outline" }], ["ghost", { emphasis: "ghost" }], ["danger", { tone: "danger" }]] as const).flatMap(row)}
      </div>
      <div style={grid}>
        {([
          ["neutral", { tone: "neutral" }],
          ["accent", { tone: "accent" }],
          ["success", { tone: "success" }],
          ["warning", { tone: "warning" }],
          ["info", { tone: "info" }],
          ["danger outline", { tone: "danger", emphasis: "outline" }],
          ["danger ghost", { tone: "danger", emphasis: "ghost" }],
          ["success outline", { tone: "success", emphasis: "outline" }],
        ] as const).flatMap(row)}
      </div>
    </div>
  ),
}
