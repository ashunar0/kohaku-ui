import type { ComponentProps, ElementType } from "react"

/* data-scope / data-part は props より後ろ（docs/contract.md の 1 章） */
const part = <T extends "div" | "aside" | "main" | "header">(name: string, tag: T) =>
  function Part(props: ComponentProps<T>) {
    const Tag = tag as ElementType
    return <Tag {...props} data-scope="app-shell" data-part={name} />
  }

/**
 * アプリの画面全体の枠。サイドバー・本文・右の欄を並べ、それぞれを中でスクロールさせる。
 *
 *   <AppShell.Root>
 *     <AppShell.Sidebar><AppShell.Header>…</AppShell.Header><AppShell.Body>…</AppShell.Body></AppShell.Sidebar>
 *     <AppShell.Main>…</AppShell.Main>
 *     {open && <AppShell.Panel aria-label="スレッド">…</AppShell.Panel>}
 *   </AppShell.Root>
 *
 * Sidebar と Panel は省ける。Panel は開いている間だけ置く（開閉の状態とフォーカスの移動は利用側が持つ）。
 * Body の下に置いたものは、スクロールせずに下端に残る（入力欄など）。
 */
export const AppShell = {
  Root: part("root", "div"),
  Sidebar: part("sidebar", "aside"),
  Main: part("main", "main"),
  Panel: part("panel", "aside"),
  Header: part("header", "header"),
  Body: part("body", "div"),
}
