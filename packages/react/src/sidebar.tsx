import { Children, cloneElement, isValidElement, useId, type ComponentProps, type ReactElement, type ReactNode } from "react"

/* data-scope / data-part は props より後ろ（docs/contract.md の 1 章） */
const attrs = (part: string) => ({ "data-scope": "sidebar", "data-part": part })

export type SidebarContentProps = ComponentProps<"nav"> & {
  /** 項目の高さ。既定は 32px、sm は 28px（チャンネルの一覧など、何十個も並ぶとき） */
  size?: "sm"
}

/** メニュー全体（nav）。aria-label の既定は「メインメニュー」 */
function Content({ size, "aria-label": label = "メインメニュー", ...props }: SidebarContentProps) {
  return <nav aria-label={label} data-size={size} {...props} {...attrs("content")} />
}

export type SidebarGroupProps = ComponentProps<"div"> & {
  /** まとまりの見出し。一覧（ul）の名前にもなる */
  label?: ReactNode
}

/** 項目のまとまり。見出しと ul を組み立てるので、中には MenuItem を並べるだけでよい */
function Group({ label, children, ...props }: SidebarGroupProps) {
  const id = useId()
  return (
    <div {...props} {...attrs("group")}>
      {label ? <h2 id={id} {...attrs("group-label")}>{label}</h2> : null}
      <ul aria-labelledby={label ? id : undefined} {...attrs("menu")}>{children}</ul>
    </div>
  )
}

function MenuItem(props: ComponentProps<"li">) {
  return <li {...props} {...attrs("menu-item")} />
}

export type SidebarMenuButtonProps = ComponentProps<"a"> & {
  /** 現在のページ。aria-current="page" を付ける */
  current?: boolean
  /** 未読がある。太字にし、読み上げに「未読あり」を添える */
  unread?: boolean
  /**
   * 子の要素に属性だけ渡す。ルーターの Link を使うとき
   *   <Sidebar.MenuButton asChild current><RouterLink to="/">経費申請</RouterLink></Sidebar.MenuButton>
   */
  asChild?: boolean
}

function MenuButton({ current, unread, asChild, children, ...props }: SidebarMenuButtonProps) {
  const state = {
    "aria-current": current ? ("page" as const) : undefined,
    "aria-description": unread ? "未読あり" : undefined,
    "data-unread": unread ? "" : undefined,
  }
  if (asChild) {
    const child = Children.only(children)
    if (!isValidElement(child)) return null
    /* 利用側が child に直接書いた属性を勝たせる（Link の asChild と同じ） */
    return cloneElement(child as ReactElement<Record<string, unknown>>, {
      ...state,
      ...props,
      ...(child.props as Record<string, unknown>),
      ...attrs("menu-button"),
    })
  }
  return <a {...state} {...props} {...attrs("menu-button")}>{children}</a>
}

/** 項目の名前。長いときに「…」で省略する。名前が短いとわかっていれば、使わずに文字を直接書いてよい */
function MenuLabel(props: ComponentProps<"span">) {
  return <span {...props} {...attrs("menu-label")} />
}

/** サイドバーに置くメニュー。列の幅やスクロールは AppShell が持つ */
export const Sidebar = { Content, Group, MenuItem, MenuButton, MenuLabel }
