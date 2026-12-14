import type { Meta, StoryObj } from "@storybook/react-vite"
import { Actions, Badge, Button, Card, Group } from "@kohaku/react"

const meta = {
  title: "Layout/Card",
  component: Card.Root,
  argTypes: {
    elevated: { control: "boolean" },
    divided: { control: "boolean" },
  },
  render: (args) => (
    <Card.Root {...args} style={{ maxWidth: "24rem" }}>
      <Card.Header>
        <Card.Title>チームメンバー</Card.Title>
      </Card.Header>
      <Card.Body style={{ fontSize: ".875rem" }}>招待リンクは 7 日で失効します。</Card.Body>
      <Card.Footer>
        <Button emphasis="outline" size="sm">招待リンクを発行</Button>
      </Card.Footer>
    </Card.Root>
  ),
} satisfies Meta<typeof Card.Root>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** 地から浮かせる。並べて置くカードは flat のままにする */
export const Elevated: Story = { args: { elevated: true } }

/** 既定は余白で区切る。線が要るときだけ divided */
export const Divided: Story = { args: { divided: true } }

/** 既定（線だけ）/ elevated / divided を並べたもの */
export const States: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(3, 1fr)", maxWidth: "60rem" }}>
      {([["既定", {}], ["elevated", { elevated: true }], ["divided", { divided: true }]] as const).map(([name, props]) => (
        <Card.Root key={name} {...props}>
          <Card.Header>
            <Card.Title>{name}</Card.Title>
            <Card.Description>招待リンクは 7 日で失効します。</Card.Description>
          </Card.Header>
          <Card.Body style={{ fontSize: ".875rem" }}>メンバーは 12 人です。</Card.Body>
          <Card.Footer>
            <Button emphasis="outline" size="sm">招待リンクを発行</Button>
          </Card.Footer>
        </Card.Root>
      ))}
    </div>
  ),
}

/** 見出しのレベルは画面に合わせて替える（既定は h3）。asChild で子の要素に属性だけ渡す */
export const TitleLevel: Story = {
  render: () => (
    <Card.Root style={{ maxWidth: "24rem" }}>
      <Card.Header>
        <Card.Title asChild><h2>経費の内訳</h2></Card.Title>
        <Card.Description>見出しは h2。見た目は h3 のときと同じ。</Card.Description>
      </Card.Header>
    </Card.Root>
  ),
}

/** 実際の画面に組んだところ */
export const InLayout: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "1fr 1fr", maxWidth: "44rem" }}>
      {[
        ["Free", "個人で試す", "success", "公開中"],
        ["Pro", "チームで使う", "warning", "承認待ち"],
      ].map(([name, desc, v, label]) => (
        <Card.Root key={name as string}>
          <Card.Header>
            <Group>
              <Card.Title>{name as string}</Card.Title>
              <Badge tone={v as "success"}>{label as string}</Badge>
            </Group>
            <Card.Description>{desc as string}</Card.Description>
          </Card.Header>
          <Card.Footer>
            <Button size="sm" emphasis="outline">詳細</Button>
          </Card.Footer>
        </Card.Root>
      ))}
    </div>
  ),
}

/**
 * footer は既定で右寄せ。寄せ方を変えるときは中に Actions を置いて align を渡す
 * （Actions は footer の幅いっぱいに伸びる）。設定画面のように、見出しの左端にボタンをそろえたいとき用。
 */
export const FooterAlign: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "1rem", maxWidth: "24rem" }}>
      {(["end", "start", "between"] as const).map((align) => (
        <Card.Root key={align}>
          <Card.Header>
            <Card.Title>align="{align}"</Card.Title>
            <Card.Description>すべての端末からログアウトします。</Card.Description>
          </Card.Header>
          <Card.Footer>
            <Actions align={align}>
              <Button emphasis="ghost" size="sm">やめる</Button>
              <Button emphasis="outline" size="sm">ログアウト</Button>
            </Actions>
          </Card.Footer>
        </Card.Root>
      ))}
    </div>
  ),
}
