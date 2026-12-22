import type { Meta, StoryObj } from "@storybook/react-vite"
import { Sidebar } from "@kohaku/react"

const meta = {
  title: "Navigation/Sidebar",
  component: Sidebar.Content,
  decorators: [(Story) => <div style={{ width: "16rem" }}><Story /></div>],
} satisfies Meta<typeof Sidebar.Content>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.MenuItem><Sidebar.MenuButton href="#" current>経費申請</Sidebar.MenuButton></Sidebar.MenuItem>
        <Sidebar.MenuItem><Sidebar.MenuButton href="#">メンバー</Sidebar.MenuButton></Sidebar.MenuItem>
        <Sidebar.MenuItem><Sidebar.MenuButton href="#">設定</Sidebar.MenuButton></Sidebar.MenuItem>
      </Sidebar.Group>
    </Sidebar.Content>
  ),
}

/** 項目の状態。hover と focus はマウスと Tab で確かめる。長い名前は MenuLabel で省略する */
export const States: Story = {
  render: () => (
    <Sidebar.Content>
      <Sidebar.Group label="状態">
        <Sidebar.MenuItem><Sidebar.MenuButton href="#">通常</Sidebar.MenuButton></Sidebar.MenuItem>
        <Sidebar.MenuItem><Sidebar.MenuButton href="#" current>現在地（current）</Sidebar.MenuButton></Sidebar.MenuItem>
        <Sidebar.MenuItem><Sidebar.MenuButton href="#" unread>未読あり（unread）</Sidebar.MenuButton></Sidebar.MenuItem>
        <Sidebar.MenuItem>
          <Sidebar.MenuButton href="#"><Sidebar.MenuLabel>カスタマーサポート-問い合わせ共有</Sidebar.MenuLabel></Sidebar.MenuButton>
        </Sidebar.MenuItem>
      </Sidebar.Group>
    </Sidebar.Content>
  ),
}

/** 何十個も並ぶときは size="sm"（28px） */
export const Small: Story = {
  render: () => (
    <Sidebar.Content size="sm" aria-label="チャンネルとメンバー">
      <Sidebar.Group label="チャンネル">
        {["全体連絡", "雑談", "開発", "デザイン", "営業"].map((name, i) => (
          <Sidebar.MenuItem key={name}><Sidebar.MenuButton href="#" current={i === 2} unread={i === 0}>{name}</Sidebar.MenuButton></Sidebar.MenuItem>
        ))}
      </Sidebar.Group>
      <Sidebar.Group label="ダイレクトメッセージ">
        {["佐藤 美咲", "鈴木 健太"].map((name) => (
          <Sidebar.MenuItem key={name}><Sidebar.MenuButton href="#">{name}</Sidebar.MenuButton></Sidebar.MenuItem>
        ))}
      </Sidebar.Group>
    </Sidebar.Content>
  ),
}

/** ルーターの Link を使うときは asChild で渡す */
export const WithRouterLink: Story = {
  render: () => (
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.MenuItem>
          <Sidebar.MenuButton asChild current><a href="#" onClick={(e) => e.preventDefault()}>経費申請</a></Sidebar.MenuButton>
        </Sidebar.MenuItem>
      </Sidebar.Group>
    </Sidebar.Content>
  ),
}
