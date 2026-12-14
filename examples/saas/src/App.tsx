import { Avatar, Breadcrumbs, HStack, Icon, IconButton, Input, Toaster, createToaster } from "@kohaku/react"
import { BarChart3, Bell, BookOpen, CircleHelp, Receipt, Search, Settings, Users } from "lucide-react"
import { useEffect, useState } from "react"
import { CategoriesPage } from "./CategoriesPage"
import { ExpenseDetailPage } from "./ExpenseDetailPage"
import { ExpensesPage } from "./ExpensesPage"
import { ImportPage } from "./ImportPage"
import { MembersPage } from "./MembersPage"
import { NewExpensePage } from "./NewExpensePage"
import { NotificationsPage, initialNotices } from "./NotificationsPage"
import { ReportPage } from "./ReportPage"
import { SettingsPage } from "./SettingsPage"
import { SignupPage } from "./SignupPage"

export const toaster = createToaster({ placement: "bottom-end", gap: 12 })

/* アイコンは利用側の責任。kohaku は図形を持たないので Lucide をそのまま使い、
   サイズ規約は <Icon asChild> で与える */
const nav = [
  { label: "経費申請", Glyph: Receipt, href: "#/" },
  { label: "メンバー", Glyph: Users, href: "#/members" },
  { label: "勘定科目", Glyph: BookOpen, href: "#/categories" },
  { label: "レポート", Glyph: BarChart3, href: "#/reports" },
  { label: "設定", Glyph: Settings, href: "#/settings" },
]

/** #/signup はログイン前なのでサイドバーを出さない。#/settings はサイドバーの中で切り替える */
function useHash() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const on = () => setHash(location.hash)
    addEventListener("hashchange", on)
    return () => removeEventListener("hashchange", on)
  }, [])
  return hash
}

export function App() {
  const hash = useHash()
  const [notices, setNotices] = useState(initialNotices)
  const unread = notices.filter((n) => n.unread).length
  if (hash === "#/signup") {
    return (
      <>
        <SignupPage />
        <Toaster toaster={toaster} />
      </>
    )
  }
  const page = hash === "#/settings" ? "設定" : hash === "#/members" ? "メンバー" : hash === "#/reports" ? "レポート" : hash === "#/notifications" ? "通知" : hash === "#/categories" ? "勘定科目" : "経費申請"
  const isNew = hash === "#/new"
  const isImport = hash === "#/import"
  const detailId = hash.startsWith("#/expenses/") ? decodeURIComponent(hash.slice("#/expenses/".length)) : null
  return (
    <div className="app">
      {/* ── サイドナビ: kohaku に無いので利用側で組む ───────────── */}
      <aside className="app-side">
        <div className="app-brand">
          <Icon asChild><Receipt /></Icon>
          <span>Keihi</span>
        </div>
        <nav aria-label="メインメニュー">
          <ul className="app-nav">
            {nav.map(({ label, Glyph, href }) => (
              <li key={label}>
                <a href={href} aria-current={label === page ? "page" : undefined}>
                  <Icon asChild><Glyph /></Icon>
                  <span>{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="app-me">
          <Avatar name="あさひ" />
          <span>
            <strong>あさひ</strong>
            <small>経理担当</small>
          </span>
        </div>
      </aside>

      <main className="app-main">
        {/* ── ヘッダー: 左にパンくず、右に全体の検索とヘルプ ─────── */}
        <header className="app-head" data-scope="stack" data-part="root" data-direction="row" data-justify="between" data-gap="md">
          <Breadcrumbs>
            <Breadcrumbs.Item href="#">ホーム</Breadcrumbs.Item>
            {isNew || isImport || detailId ? (
              <>
                <Breadcrumbs.Item href="#/">{page}</Breadcrumbs.Item>
                <Breadcrumbs.Item current>{detailId ?? (isImport ? "カード明細の取り込み" : "新規申請")}</Breadcrumbs.Item>
              </>
            ) : (
              <Breadcrumbs.Item current>{page}</Breadcrumbs.Item>
            )}
          </Breadcrumbs>
          <HStack gap="xs">
            <Input type="search" size="sm" icon={<Search />} placeholder="申請・メンバーを検索" aria-label="検索" className="app-search" />
            <IconButton emphasis="ghost" size="sm" label={unread ? `通知（未読 ${unread} 件）` : "通知"} indicator={unread > 0} asChild>
              <a href="#/notifications"><Icon asChild><Bell /></Icon></a>
            </IconButton>
            <IconButton emphasis="ghost" size="sm" label="ヘルプ">
              <Icon asChild><CircleHelp /></Icon>
            </IconButton>
          </HStack>
        </header>
        <div className="app-body">
          {page === "設定" ? <SettingsPage /> : page === "メンバー" ? <MembersPage /> : page === "レポート" ? <ReportPage /> : page === "勘定科目" ? <CategoriesPage /> : page === "通知" ? <NotificationsPage items={notices} setItems={setNotices} /> : isNew ? <NewExpensePage /> : isImport ? <ImportPage /> : detailId ? <ExpenseDetailPage key={detailId} id={detailId} /> : <ExpensesPage />}
        </div>
      </main>

      <Toaster toaster={toaster} />
    </div>
  )
}
