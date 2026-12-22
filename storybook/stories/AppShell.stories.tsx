import type { Meta, StoryObj } from "@storybook/react-vite"
import { AppShell, Button, IconButton, Input, Sidebar } from "@kohaku/react"
import { useRef, useState, type CSSProperties } from "react"

const meta = {
  title: "Layout/AppShell",
  parameters: { layout: "fullscreen" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/* 既定は画面の高さ。Docs に並べるため、ここでは高さを決めている */
const height = { "--kh-app-shell-height": "28rem" } as CSSProperties
const pad: CSSProperties = { padding: "var(--kh-space-4)" }

const Menu = () => (
  <AppShell.Sidebar>
    <AppShell.Header><strong>琥珀商事</strong></AppShell.Header>
    <AppShell.Body>
      <Sidebar.Content>
        <Sidebar.Group>
          <Sidebar.MenuItem><Sidebar.MenuButton href="#" current>経費申請</Sidebar.MenuButton></Sidebar.MenuItem>
          <Sidebar.MenuItem><Sidebar.MenuButton href="#">メンバー</Sidebar.MenuButton></Sidebar.MenuItem>
          <Sidebar.MenuItem><Sidebar.MenuButton href="#">設定</Sidebar.MenuButton></Sidebar.MenuItem>
        </Sidebar.Group>
      </Sidebar.Content>
    </AppShell.Body>
  </AppShell.Sidebar>
)

/** サイドバーと本文。画面の高さに固定され、Body がそれぞれ中でスクロールする */
export const Default: Story = {
  render: () => (
    <AppShell.Root style={height}>
      <Menu />
      <AppShell.Main>
        <AppShell.Header><strong>経費申請</strong></AppShell.Header>
        <AppShell.Body tabIndex={0} role="region" aria-label="本文">
          <div style={pad}>{Array.from({ length: 20 }, (_, i) => <p key={i}>申請 EX-{1042 + i}</p>)}</div>
        </AppShell.Body>
      </AppShell.Main>
    </AppShell.Root>
  ),
}

/**
 * 右の欄。開いている間だけ Panel を置く。フォーカスの移動は利用側で行う。
 * 幅が 1024px 以下のときは、本文の場所に表示する
 */
export const WithPanel: Story = {
  render: function Render() {
    const [open, setOpen] = useState(false)
    const trigger = useRef<HTMLButtonElement | null>(null)
    const close = () => {
      setOpen(false)
      /* 狭い幅では、閉じるまで本文が表示されていない。表示されてから戻す */
      requestAnimationFrame(() => trigger.current?.focus())
    }
    return (
      <AppShell.Root style={height}>
        <Menu />
        <AppShell.Main>
          <AppShell.Header><strong>経費申請</strong></AppShell.Header>
          <AppShell.Body><div style={pad}><Button emphasis="outline" onClick={(e) => { trigger.current = e.currentTarget; setOpen(true) }}>コメントを表示</Button></div></AppShell.Body>
        </AppShell.Main>
        {open ? (
          <AppShell.Panel aria-label="コメント">
            <AppShell.Header>
              <strong>コメント</strong>
              <IconButton label="コメントを閉じる" emphasis="ghost" size="sm" onClick={close} style={{ marginInlineStart: "auto" }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M18 6 6 18M6 6l12 12" /></svg>
              </IconButton>
            </AppShell.Header>
            <AppShell.Body><div style={pad}>領収書を確認しました。</div></AppShell.Body>
            {/* Body の下に置いたものは、スクロールせずに下端に残る */}
            <div style={pad}><Input aria-label="コメント" placeholder="コメントを入力" /></div>
          </AppShell.Panel>
        ) : null}
      </AppShell.Root>
    )
  },
}
